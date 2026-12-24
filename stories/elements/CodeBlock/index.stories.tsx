import React from 'react';
import { CodeBlockProps } from 'ui/elements/CodeBlock';
import { NSButton, NSCodeBlock } from 'ui/index';

export default {
    title: 'Elements/NSCodeBlock',
    component: NSCodeBlock,
};

const Template = (args: CodeBlockProps) => (
    <div style={{ maxWidth: 640 }}>
        <NSCodeBlock {...args} />
    </div>
);

const SAMPLE = `import { NSButton } from '@newtonschool/grauity';

export const Toolbar = ({ onSave }) => (
    <NSButton icon="check" onClick={onSave}>
        Save changes
    </NSButton>
);`;

const LOG = `Build started
Compiled 214 modules in 3.2 s
Wrote dist/index.js (48 kB)`;

const ERROR = `TypeError: Cannot read properties of undefined (reading 'id')
    at getRow (src/table.ts:42:18)
    at renderRows (src/table.ts:88:5)`;

export const Component = Template.bind({});
Component.args = {
    title: 'Toolbar.tsx',
    language: 'TypeScript',
    icon: 'code',
    code: SAMPLE,
    showLineNumbers: true,
    highlightedLines: [4],
};

export const Inverted = Template.bind({});
Inverted.args = { ...Component.args, variant: 'inverted' };

export const WithoutHeader = Template.bind({});
WithoutHeader.args = { code: 'npm install @newtonschool/grauity' };

export const Sections = Template.bind({});
Sections.args = {
    title: 'Output',
    icon: 'terminal',
    sections: [
        { id: 'log', code: LOG },
        {
            id: 'error',
            label: 'Errors',
            icon: 'exclamation-triangle-filled',
            color: 'error',
            code: ERROR,
        },
    ],
    footer: 'Finished in 3.4 s',
};

export const InvertedSections = Template.bind({});
InvertedSections.args = { ...Sections.args, variant: 'inverted' };

export const WrappedWithMaxHeight = Template.bind({});
WrappedWithMaxHeight.args = {
    title: 'Response',
    language: 'JSON',
    isWrapped: true,
    maxHeight: '140px',
    code: JSON.stringify(
        {
            id: 'evt_204',
            type: 'invoice.paid',
            description:
                'A long line wraps to the next row, so the reader does not scroll to the side.',
            items: [1, 2, 3],
        },
        null,
        4
    ),
};

export const CustomActionsAndIcons = Template.bind({});
CustomActionsAndIcons.args = {
    title: 'deploy.sh',
    icon: 'terminal-filled',
    code: 'npm run build\nnpm publish --tag next',
    actions: (
        <NSButton size="small" variant="tertiary" color="neutral">
            Run
        </NSButton>
    ),
    copyIcon: 'link',
    copyButtonText: 'Copy the script',
};

const KEYWORDS = /(\bconst\b|\breturn\b|'[^']*')/g;

export const CustomHighlighter = Template.bind({});
CustomHighlighter.args = {
    title: 'greet.js',
    code: 'const greet = (name) => {\n    return \'Hello \' + name;\n};',
    renderCode: (code: string) => (
        <pre
            style={{
                margin: 0,
                fontFamily: 'var(--font-family-code)',
                fontSize: 13,
                lineHeight: '21px',
            }}
        >
            {code.split(KEYWORDS).map((part, index) => (
                <span
                    key={`${part}-${index + 1}`}
                    style={{
                        color: KEYWORDS.test(part)
                            ? 'var(--text-emphasis-purple-default)'
                            : 'inherit',
                    }}
                >
                    {part}
                </span>
            ))}
        </pre>
    ),
};

export const Empty = Template.bind({});
Empty.args = {
    title: 'Output',
    icon: 'terminal',
    code: '',
    emptyStateMessage: 'Run the script to see its output.',
};
