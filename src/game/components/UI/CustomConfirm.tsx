import { useEffect } from 'react';
import { useTextes } from '../../../TextContext';

import {
  ConfirmDataProps
} from '../../types/props/components/ConfirmDataProps';

export default function CustomConfirm({ message, onConfirm, onCancel }: ConfirmDataProps) {
  const { textes } = useTextes();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-lg max-w-sm w-full p-6'>
        <p className='text-lg font-medium mb-4'>{message}</p>
        <div className='flex justify-end space-x-3'>
          <button
            onClick={onCancel}
            className='px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition'
          >
            {textes.common.cancel}
          </button>
          <button
            onClick={onConfirm}
            className='px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition'
          >
            {textes.common.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
