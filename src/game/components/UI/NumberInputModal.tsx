import { useState } from 'react';
import { useTextes } from '../../../TextContext';

import {
    NumberInputModalProps
} from '../../types/props/components/NumberInputModalProps';

export default function NumberInputModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    placeholder = '',
    min = 1
}: NumberInputModalProps) {
    const [value, setValue] = useState('');
    const [error, setError] = useState('');
    const { textes } = useTextes();

    if (!isOpen) return null;

    const handleConfirm = () => {
        const num = parseInt(value, 10);

        if (isNaN(num)) {
            setError(textes.common.rolespool.inputModal.errorNumberNotValid);
            return;
        }

        if (num < min) {
            setError(`${textes.common.rolespool.inputModal.errorNumberTooLow} ${min}`);
            return;
        }

        onConfirm(num);
        setValue('');
        setError('');
    };

    const handleCancel = () => {
        setValue('');
        setError('');
        onClose();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleConfirm();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    return (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
            <div className='bg-white rounded-lg shadow-xl p-6 w-96 max-w-[90vw]'>
                <h3 className='text-xl font-bold mb-4 text-gray-800'>{title}</h3>

                <input
                    type='number'
                    min={min}
                    value={value}
                    onChange={(e) => {
                        setValue(e.target.value);
                        setError('');
                    }}
                    onKeyDown={handleKeyPress}
                    placeholder={placeholder}
                    className='w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg'
                />

                {error && (
                    <p className='text-red-500 text-sm mt-2'>{error}</p>
                )}

                <div className='flex gap-3 mt-6'>
                    <button
                        onClick={handleCancel}
                        className='flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold'
                    >
                        {textes.common.rolespool.inputModal.cancel}
                    </button>
                    <button
                        onClick={handleConfirm}
                        className='flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold'
                    >
                        {textes.common.rolespool.inputModal.confirm}
                    </button>
                </div>
            </div>
        </div>
    );
}