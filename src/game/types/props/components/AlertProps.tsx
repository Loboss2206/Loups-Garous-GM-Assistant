import { ReactNode } from 'react';

export interface AlertProps {
    message: ReactNode;
    type: string;
    onClose: () => void;
    duration: number;
}