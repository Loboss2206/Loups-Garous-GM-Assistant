import { ChronoProps } from '../../types/props/components/ChronoProps';
import { useEffect, useState } from 'react';
import { useTextes } from '../../../TextContext';

export default function Chrono({ initialTime, nextPhase, textNextPhase }: ChronoProps) {
    const { textes } = useTextes();

    const [time, setTime] = useState(initialTime);

    useEffect(() => {
        if (time <= 0) return;
        const timer = setInterval(() => {
            setTime((t) => t - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [time]);

    return (
        <div className='m-auto w-fit bg-gray-200/50 border border-gray-400 rounded-md text-center flex gap-4 items-center px-16 py-4'>

            <div className='text-4xl font-bold text-gray-800 p-2 flex justify-end'>
                {time > 59
                    ? `${Math.floor(time / 60)}m${(time % 60).toString().padStart(2, '0')}`
                    : `${time}s`}
            </div>

            <div className='w-fit flex flex-col gap-4 items-end p-2'>
                <button
                    type='button'
                    onClick={() => setTime(initialTime)}
                    className='sm:px-6 sm:py-2 px-4 py-1.5 border border-gray-700 rounded-md shadow-sm transition-colors bg-gray-500 text-white w-full'
                >
                    {textes.common.restartChrono}
                </button>

                <button
                    type='button'
                    onClick={() => nextPhase()}
                    className='sm:px-6 sm:py-2 px-4 py-1.5 border border-gray-700 rounded-md shadow-sm transition-colors bg-gray-500 text-white w-full'
                >
                    {textNextPhase}
                </button>
            </div>
        </div >

    );
}
