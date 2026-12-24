import React, { useContext, useState } from 'react';

import HoverCard from '../HoverCard';
import { IconSlot } from '../Icon';
import { useTimelineSlot } from './config';
import {
    StyledAttachment,
    StyledAttachmentDescription,
    StyledAttachmentItem,
    StyledAttachmentLabel,
    StyledAttachments,
    StyledAttachmentTile,
    StyledMoreAttachments,
} from './TimelineAttachments.styles';
import { TimelineContext } from './TimelineContext';
import { TimelineAttachment, TimelineItemProps } from './types';

const Attachment = ({
    label,
    description,
    icon,
    media,
    color = 'neutral',
    details,
    href,
    target,
    onClick,
}: TimelineAttachment) => {
    const slot = useTimelineSlot();
    const isLink = Boolean(href);
    const isButton = !isLink && Boolean(onClick || details);
    const linkProps = {
        as: 'a' as const,
        href,
        target,
        rel: target === '_blank' ? 'noopener noreferrer' : undefined,
    };

    const attachment = (
        <StyledAttachment
            {...slot('attachment')}
            {...(isLink && linkProps)}
            {...(isButton && { as: 'button' as const, type: 'button' })}
            onClick={onClick}
            $isAction={isLink || isButton}
        >
            {(media || icon) && (
                <StyledAttachmentTile
                    {...slot('attachmentIcon')}
                    data-tile
                    $color={media ? undefined : color}
                >
                    {media ?? (
                        <IconSlot icon={icon} size="16" color="currentColor" />
                    )}
                </StyledAttachmentTile>
            )}
            <StyledAttachmentLabel>{label}</StyledAttachmentLabel>
            {description && (
                <StyledAttachmentDescription>
                    {description}
                </StyledAttachmentDescription>
            )}
        </StyledAttachment>
    );

    return details ? (
        <HoverCard {...slot('details')} content={details}>
            {attachment}
        </HoverCard>
    ) : (
        attachment
    );
};

interface TimelineAttachmentsProps {
    attachments: TimelineItemProps['attachments'];
    isBranched?: boolean;
}

const TimelineAttachments = ({
    attachments,
    isBranched = false,
}: TimelineAttachmentsProps) => {
    const slot = useTimelineSlot();
    const { maxVisibleAttachments, moreAttachmentsText, lessAttachmentsText } =
        useContext(TimelineContext);
    const [isExpanded, setIsExpanded] = useState(false);

    const hiddenCount = attachments.length - maxVisibleAttachments;
    const hasMore = hiddenCount > 0;
    const visibleAttachments =
        hasMore && !isExpanded
            ? attachments.slice(0, maxVisibleAttachments)
            : attachments;

    return (
        <StyledAttachments
            {...slot('attachments')}
            role="list"
            $isBranched={isBranched}
        >
            {visibleAttachments.map((attachment, index) => {
                const isElement = React.isValidElement(attachment);
                return (
                    <StyledAttachmentItem
                        key={
                            (isElement
                                ? attachment.key
                                : (attachment as TimelineAttachment).id) ??
                            index
                        }
                        $position={index}
                    >
                        {isElement ? (
                            attachment
                        ) : (
                            <Attachment
                                {...(attachment as TimelineAttachment)}
                            />
                        )}
                    </StyledAttachmentItem>
                );
            })}
            {hasMore && (
                <StyledAttachmentItem $position={visibleAttachments.length}>
                    <StyledMoreAttachments
                        {...slot('moreAttachments')}
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded
                            ? lessAttachmentsText
                            : moreAttachmentsText(hiddenCount)}
                    </StyledMoreAttachments>
                </StyledAttachmentItem>
            )}
        </StyledAttachments>
    );
};

export default TimelineAttachments;
