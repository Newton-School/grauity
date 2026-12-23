const MESSAGE_SELECTOR = '[data-chat-message]';

const SAFE_PROTOCOLS = ['http:', 'https:'];

const RELATIVE_HOST = 'relative.invalid';

export const getReadableText = (element: HTMLElement): string =>
    (element.innerText ?? element.textContent ?? '').trim();

export const hasMessages = (container: HTMLElement): boolean =>
    container.querySelector(MESSAGE_SELECTOR) !== null;

export const isLastMessage = (element: HTMLElement): boolean => {
    const message = element.closest(MESSAGE_SELECTOR);
    const all = message
        ?.closest('[role="log"]')
        ?.querySelectorAll(MESSAGE_SELECTOR);
    return Boolean(all) && all[all.length - 1] === message;
};

export const formatElapsed = (elapsedSeconds: number): string => {
    const total = Math.max(0, Math.floor(elapsedSeconds));
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
};

export const getSafeUrl = (url: string): URL | null => {
    try {
        const parsed = new URL(url, `https://${RELATIVE_HOST}`);
        return SAFE_PROTOCOLS.includes(parsed.protocol) ? parsed : null;
    } catch {
        return null;
    }
};

export const getHostName = (url: string): string => {
    const host = getSafeUrl(url)?.hostname ?? '';
    return host === RELATIVE_HOST ? '' : host.replace(/^www\./, '');
};
