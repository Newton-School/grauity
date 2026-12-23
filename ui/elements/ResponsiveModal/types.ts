import { BottomSheetProps } from '../BottomSheet';
import { ModalProps } from '../Modal/Modal';

export interface ResponsiveModalProps
    extends Omit<
        ModalProps,
        'hideOnClickAway' | 'onHide' | 'body' | 'mobileBottomFullWidth'
    > {
    hideOnClickAway?: boolean;
    sheetHeight?: BottomSheetProps['height'];
    breakpoint?: 'mobile' | 'tablet';
}
