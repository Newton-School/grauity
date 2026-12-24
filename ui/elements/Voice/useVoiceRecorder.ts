import { useCallback, useEffect, useRef, useState } from 'react';

import {
    canRecord,
    createLevelTrack,
    getMimeType,
    getRecorderError,
    LevelTrack,
    resamplePeaks,
} from './audio';
import { MIME_TYPES, PEAK_INTERVAL, STORED_PEAKS } from './constants';
import {
    RecorderError,
    RecorderStatus,
    UseVoiceRecorderOptions,
    VoiceRecorderState,
    VoiceRecording,
} from './types';
import useAudioLevel from './useAudioLevel';

interface Session {
    recorder: MediaRecorder;
    stream: MediaStream;
    chunks: Blob[];
    track: LevelTrack;
    elapsed: number;
    resumedAt: number | null;
    isDiscarded: boolean;
}

const getElapsed = ({ elapsed, resumedAt }: Session) =>
    elapsed + (resumedAt === null ? 0 : performance.now() - resumedAt);

const useVoiceRecorder = (
    options: UseVoiceRecorderOptions = {}
): VoiceRecorderState => {
    const latest = useRef(options);
    latest.current = options;

    const session = useRef<Session | null>(null);
    const request = useRef(0);
    const lastUrl = useRef<string | null>(null);
    const [status, setStatus] = useState<RecorderStatus>('idle');
    const [error, setError] = useState<RecorderError | null>(null);
    const [duration, setDuration] = useState(0);
    const [recording, setRecording] = useState<VoiceRecording | null>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const getLevel = useAudioLevel(stream);

    const releaseUrl = () => {
        if (lastUrl.current) {
            URL.revokeObjectURL(lastUrl.current);
            lastUrl.current = null;
        }
    };

    const releaseMicrophone = () => {
        session.current?.stream.getTracks().forEach((track) => track.stop());
        session.current = null;
        setStream(null);
    };

    const fail = (reason: RecorderError) => {
        setError(reason);
        setStatus('error');
        latest.current.onError?.(reason);
    };

    const finish = (current: Session) => {
        if (current.isDiscarded) {
            return;
        }
        const { recorder, chunks, track } = current;
        const { levels } = track;
        const elapsed = getElapsed(current);
        releaseMicrophone();
        const mimeType = recorder.mimeType || chunks[0]?.type || 'audio/webm';
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        lastUrl.current = url;
        const result: VoiceRecording = {
            blob,
            url,
            mimeType,
            duration: elapsed / 1000,
            peaks: resamplePeaks(levels, Math.min(levels.length, STORED_PEAKS)),
        };
        setRecording(result);
        setDuration(result.duration);
        setStatus('stopped');
        latest.current.onComplete?.(result);
    };

    const stop = useCallback(() => {
        const { current } = session;
        if (!current || current.recorder.state === 'inactive') {
            return;
        }
        current.elapsed = getElapsed(current);
        current.resumedAt = null;
        current.recorder.stop();
    }, []);

    const reset = useCallback(({ shouldKeepUrl = false } = {}) => {
        request.current += 1;
        const { current } = session;
        if (current) {
            current.isDiscarded = true;
            if (current.recorder.state !== 'inactive') {
                current.recorder.stop();
            }
            releaseMicrophone();
        }
        if (shouldKeepUrl) {
            lastUrl.current = null;
        }
        releaseUrl();
        setRecording(null);
        setDuration(0);
        setError(null);
        setStatus('idle');
    }, []);

    const start = useCallback(async () => {
        if (session.current) {
            return;
        }
        if (!canRecord()) {
            fail('unsupported');
            return;
        }
        request.current += 1;
        const requestId = request.current;
        releaseUrl();
        setRecording(null);
        setError(null);
        setDuration(0);
        setStatus('requesting');

        const {
            audioConstraints = {
                echoCancellation: true,
                noiseSuppression: true,
            },
            mimeTypes = MIME_TYPES,
            audioBitsPerSecond,
        } = latest.current;

        let microphone: MediaStream | null = null;
        try {
            microphone = await navigator.mediaDevices.getUserMedia({
                audio: audioConstraints,
            });
            if (requestId !== request.current) {
                microphone.getTracks().forEach((track) => track.stop());
                return;
            }
            const mimeType = getMimeType(mimeTypes);
            const recorder = new MediaRecorder(microphone, {
                ...(mimeType && { mimeType }),
                ...(audioBitsPerSecond && { audioBitsPerSecond }),
            });
            const current: Session = {
                recorder,
                stream: microphone,
                chunks: [],
                track: createLevelTrack(),
                elapsed: 0,
                resumedAt: performance.now(),
                isDiscarded: false,
            };
            recorder.ondataavailable = ({ data }) => {
                if (data.size > 0) {
                    current.chunks.push(data);
                }
            };
            recorder.onstop = () => finish(current);
            recorder.start();
            session.current = current;
        } catch (reason) {
            microphone?.getTracks().forEach((track) => track.stop());
            if (requestId === request.current) {
                fail(getRecorderError(reason));
            }
            return;
        }
        setStream(microphone);
        setStatus('recording');
        latest.current.onStart?.();
    }, []);

    const pause = useCallback(() => {
        const { current } = session;
        if (current?.recorder.state === 'recording') {
            current.elapsed = getElapsed(current);
            current.resumedAt = null;
            current.recorder.pause();
            setStatus('paused');
        }
    }, []);

    const resume = useCallback(() => {
        const { current } = session;
        if (current?.recorder.state === 'paused') {
            current.resumedAt = performance.now();
            current.recorder.resume();
            setStatus('recording');
        }
    }, []);

    useEffect(() => {
        if (status !== 'recording') {
            return undefined;
        }
        const timer = setInterval(() => {
            const { current } = session;
            if (!current) {
                return;
            }
            current.track.add(getLevel());
            const seconds = getElapsed(current) / 1000;
            const { maxDuration } = latest.current;
            setDuration((previous) =>
                Math.floor(previous) === Math.floor(seconds)
                    ? previous
                    : seconds
            );
            if (maxDuration && seconds >= maxDuration) {
                stop();
            }
        }, PEAK_INTERVAL);
        return () => clearInterval(timer);
    }, [status, getLevel, stop]);

    useEffect(
        () => () => {
            request.current += 1;
            const { current } = session;
            if (current) {
                current.isDiscarded = true;
                current.stream.getTracks().forEach((track) => track.stop());
                session.current = null;
            }
            releaseUrl();
        },
        []
    );

    return {
        status,
        error,
        duration,
        recording,
        stream,
        getLevel,
        start,
        pause,
        resume,
        stop,
        reset,
    };
};

export default useVoiceRecorder;
