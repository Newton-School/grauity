import React from 'react';

import { SortableListId } from './types';

export type SortableSnapshot = Map<SortableListId, { x: number; y: number }>;

interface SnapshotBoundaryProps {
    signature: string;
    isSorting: boolean;
    capture: () => SortableSnapshot;
    onSettle: (snapshot: SortableSnapshot) => void;
    children: React.ReactNode;
}

class SnapshotBoundary extends React.Component<SnapshotBoundaryProps> {
    getSnapshotBeforeUpdate(previous: SnapshotBoundaryProps) {
        const { signature, isSorting, capture } = this.props;
        const hasNewOrder = previous.signature !== signature;
        const hasEnded = previous.isSorting && !isSorting;
        return hasNewOrder || hasEnded ? capture() : null;
    }

    componentDidUpdate(
        _props: SnapshotBoundaryProps,
        _state: unknown,
        snapshot: SortableSnapshot | null
    ) {
        const { onSettle } = this.props;
        if (snapshot) {
            onSettle(snapshot);
        }
    }

    render() {
        const { children } = this.props;
        return children;
    }
}

export default SnapshotBoundary;
