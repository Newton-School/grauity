type EventHandler<Event> = (event: Event) => void;

export const joinHandlers =
    <Event>(
        consumerHandler: EventHandler<Event> | undefined,
        ownHandler: EventHandler<Event>
    ): EventHandler<Event> =>
        (event) => {
            consumerHandler?.(event);
            ownHandler(event);
        };
