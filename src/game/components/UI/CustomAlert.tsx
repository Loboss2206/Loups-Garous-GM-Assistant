import { AlertProps } from '../../types/props/components/AlertProps';
import { useEffect } from 'react';

export default function CustomAlert({ message, type = 'info', onClose, duration }: AlertProps) {
  useEffect(() => {
    if (duration && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const colors = {
    info: 'bg-blue-100 border-blue-400 text-blue-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
    error: 'bg-red-100 border-red-400 text-black',
  };

  return (
    <div className='fixed top-4 left-1/2 transform -translate-x-1/2 z-50'>
      <div
        className={`border-l-4 p-4 rounded shadow-lg ${colors[type]} max-w-lg`}
        role='alert'
      >
        <div className='flex justify-between items-start'>
          <div>{message}</div>
          {onClose && (
            <button
              className='ml-4 text-lg font-bold leading-none focus:outline-none'
              aria-label='Close'
              onClick={onClose}
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
