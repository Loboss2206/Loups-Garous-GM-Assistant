import Chrono from '../../UI/Chrono';
import { useEffect, useState } from 'react';

import {
    TimedDiscussionPhaseProps
} from '../../../types/props/phases/TimedDiscussionPhaseProps';

export default function TimedDiscussionPhase({ initialTime = 60, nextPhase, title, description, textNextPhase }: TimedDiscussionPhaseProps) {
    const [time, setTime] = useState(initialTime);

    useEffect(() => {
        if (time <= 0) return;
        const timer = setInterval(() => {
            setTime((t) => t - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [time]);

    return (
        <div className='flex flex-col justify-center gap-2 sm:gap-4 max-w-4xl mx-auto p-4 sm:p-10 text-center bg-white/80 rounded-2xl shadow-lg'>
            <h1 className='text-3xl font-bold'>{title}</h1>
            <p className='text-lg font-normal text-gray-700 italic'>
                {description}
            </p>
            <Chrono initialTime={initialTime} nextPhase={nextPhase} textNextPhase={textNextPhase}></Chrono>
        </div >
    );
}
