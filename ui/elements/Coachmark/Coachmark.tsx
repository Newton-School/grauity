import React, { forwardRef } from 'react';

import CoachmarkTour from './CoachmarkTour';
import { configureCoachmark } from './config';
import { CoachmarkProps } from './types';

const Coachmark = forwardRef<HTMLDivElement, CoachmarkProps>(
    ({ isOpen, ...rest }, ref) =>
        isOpen ? <CoachmarkTour {...rest} ref={ref} /> : null
);

Coachmark.displayName = 'NSCoachmark';

export default configureCoachmark(Coachmark);
