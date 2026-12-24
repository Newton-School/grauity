import { ChatSource, ChatSuggestion, ChatThinkingStep } from 'ui/elements/Chat';

export const ANSWER =
    'Orders grew by 12% last month. Most of the growth came from repeat customers, who ordered 1.8 times on average. ' +
    'New customers stayed flat, and the refund rate went down to 2.1%. ' +
    'Keep the free delivery offer for one more month, then compare the results again.';

export const suggestions: ChatSuggestion[] = [
    { label: 'Show this as a chart', icon: 'growth-up' },
    { label: 'Which products sold best?', icon: 'question-circle' },
    { label: 'Write a short summary', icon: 'sparkle' },
];

export const sources: ChatSource[] = [
    {
        title: 'Orders report, March',
        url: '/reports/orders',
        description: 'Updated 2 hours ago',
        icon: 'file',
    },
    {
        title: 'How to measure customer retention',
        url: 'https://en.wikipedia.org/wiki/Customer_retention',
    },
    {
        title: 'Refund rate',
        url: 'https://en.wikipedia.org/wiki/Product_return',
    },
];

export const steps: ChatThinkingStep[] = [
    { label: 'Read your question', status: 'done' },
    {
        label: 'Search the orders report',
        description: '3 files, 1,204 rows',
        status: 'done',
    },
    { label: 'Compare the last two months', status: 'active' },
    { label: 'Write the answer', status: 'pending' },
];
