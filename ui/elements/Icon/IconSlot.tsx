import React from 'react';

import Icon from './Icon';
import { IconSlotProps } from './types';

const IconSlot = ({ icon, ...rest }: IconSlotProps) =>
    typeof icon === 'string' ? <Icon {...rest} name={icon} /> : icon ?? null;

export default IconSlot;
