import { createConfigurable } from '../../config';

export type ActionRequestSlot =
    | 'main'
    | 'mark'
    | 'text'
    | 'title'
    | 'description'
    | 'status'
    | 'details'
    | 'detail'
    | 'detailLabel'
    | 'detailValue'
    | 'content'
    | 'footer'
    | 'remember'
    | 'actions';

export const {
    configure: configureActionRequest,
    useSlot: useActionRequestSlot,
} = createConfigurable<ActionRequestSlot>('ActionRequest');
