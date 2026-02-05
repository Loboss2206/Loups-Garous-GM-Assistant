export interface NumberInputModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (value: number) => void;
    title: string;
    placeholder?: string;
    min?: number;
}