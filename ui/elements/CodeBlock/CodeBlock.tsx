import React, { forwardRef, useId } from 'react';

import CopyButton from '../CopyButton';
import { IconSlot } from '../Icon';
import {
    StyledCodeActions,
    StyledCodeBlock,
    StyledCodeBody,
    StyledCodeCustom,
    StyledCodeEmpty,
    StyledCodeFooter,
    StyledCodeHeader,
    StyledCodeHeaderIcon,
    StyledCodeLabel,
    StyledCodeLanguage,
    StyledCodeLine,
    StyledCodeLineText,
    StyledCodeNumber,
    StyledCodePre,
    StyledCodeSection,
    StyledCodeTitle,
    StyledFloatingActions,
} from './CodeBlock.styles';
import { configureCodeBlock, useCodeBlockSlot } from './config';
import { CodeBlockProps, CodeBlockSection } from './types';

const CodeBlock = forwardRef<HTMLDivElement, CodeBlockProps>((props, ref) => {
    const {
        code = '',
        sections: sectionsProp,
        title,
        icon,
        language,
        actions,
        footer,
        variant = 'subtle',
        showLineNumbers = false,
        highlightedLines = [],
        isWrapped = false,
        maxHeight,
        renderCode,
        emptyStateMessage = 'Nothing to show',
        showCopyButton = true,
        copyText,
        copyButtonText = 'Copy',
        copiedText = 'Copied',
        copyFailedText = 'Could not copy',
        copyIcon,
        copiedIcon,
        onCopy,
        ariaLabel = 'Code',
        ...rest
    } = props;
    const slot = useCodeBlockSlot();

    const titleId = useId();
    const sections = (sectionsProp ?? [{ code }]).filter(
        (section) => section.code
    );
    const hasCode = sections.length > 0;
    const showHeader = Boolean(title || icon || language);

    const toolbar = (actions || (showCopyButton && hasCode)) && (
        <>
            {actions}
            {showCopyButton && hasCode && (
                <CopyButton
                    text={
                        copyText ??
                        sections.map((section) => section.code).join('\n')
                    }
                    buttonText={copyButtonText}
                    copiedText={copiedText}
                    failedText={copyFailedText}
                    copyIcon={copyIcon}
                    copiedIcon={copiedIcon}
                    onCopy={onCopy}
                    isIconOnly
                />
            )}
        </>
    );

    const renderLines = (section: CodeBlockSection) => {
        const lines = section.code.replace(/\n$/, '').split('\n');
        return (
            <StyledCodePre {...slot('pre')}>
                <code>
                    {lines.map((line, index) => {
                        const number = index + 1;
                        const isHighlighted = highlightedLines.includes(number);
                        return (
                            <StyledCodeLine
                                {...slot('line')}
                                key={number}
                                $isHighlighted={isHighlighted}
                                data-highlighted={isHighlighted || undefined}
                            >
                                {showLineNumbers && (
                                    <StyledCodeNumber
                                        {...slot('number')}
                                        aria-hidden="true"
                                        $digits={String(lines.length).length}
                                    >
                                        {number}
                                    </StyledCodeNumber>
                                )}
                                <StyledCodeLineText {...slot('lineText')}>
                                    {line}
                                    {'\n'}
                                </StyledCodeLineText>
                            </StyledCodeLine>
                        );
                    })}
                </code>
            </StyledCodePre>
        );
    };

    return (
        <StyledCodeBlock
            {...slot('root')}
            {...rest}
            ref={ref}
            $variant={variant}
        >
            {showHeader && (
                <StyledCodeHeader {...slot('header')}>
                    {icon && (
                        <StyledCodeHeaderIcon {...slot('headerIcon')}>
                            <IconSlot
                                icon={icon}
                                size="16"
                                color="currentColor"
                            />
                        </StyledCodeHeaderIcon>
                    )}
                    {title && (
                        <StyledCodeTitle {...slot('title')} id={titleId}>
                            {title}
                        </StyledCodeTitle>
                    )}
                    {language && (
                        <StyledCodeLanguage {...slot('language')}>
                            {language}
                        </StyledCodeLanguage>
                    )}
                    {toolbar && (
                        <StyledCodeActions {...slot('actions')}>
                            {toolbar}
                        </StyledCodeActions>
                    )}
                </StyledCodeHeader>
            )}
            {!showHeader && toolbar && (
                <StyledFloatingActions {...slot('floatingActions')}>
                    {toolbar}
                </StyledFloatingActions>
            )}
            {hasCode ? (
                <StyledCodeBody
                    {...slot('body')}
                    role="region"
                    tabIndex={0}
                    aria-label={title ? undefined : ariaLabel}
                    aria-labelledby={title ? titleId : undefined}
                    data-wrapped={isWrapped}
                    $maxHeight={maxHeight}
                    $hasFloatingActions={!showHeader && Boolean(toolbar)}
                >
                    {sections.map((section, index) => (
                        <StyledCodeSection
                            {...slot('section')}
                            key={section.id ?? index}
                            $color={section.color}
                        >
                            {section.label && (
                                <StyledCodeLabel {...slot('label')}>
                                    <IconSlot
                                        icon={section.icon}
                                        size="16"
                                        color="currentColor"
                                    />
                                    {section.label}
                                </StyledCodeLabel>
                            )}
                            {renderCode ? (
                                <StyledCodeCustom {...slot('custom')}>
                                    {renderCode(section.code, section)}
                                </StyledCodeCustom>
                            ) : (
                                renderLines(section)
                            )}
                        </StyledCodeSection>
                    ))}
                </StyledCodeBody>
            ) : (
                <StyledCodeEmpty {...slot('empty')}>
                    {emptyStateMessage}
                </StyledCodeEmpty>
            )}
            {footer && (
                <StyledCodeFooter {...slot('footer')}>
                    {footer}
                </StyledCodeFooter>
            )}
        </StyledCodeBlock>
    );
});

CodeBlock.displayName = 'NSCodeBlock';

export default configureCodeBlock(CodeBlock);
