import { useState } from 'react';
import { ToolTipProps } from '../../types/props/components/ToolTipProps';

export default function ToolTip({ content }: ToolTipProps) {
    const [tooltipAlign, setTooltipAlign] = useState('left-1/2 -translate-x-1/2');
    const [arrowAlign, setArrowAlign] = useState('left-1/2 -translate-x-1/2');

    const handlePosition = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const screenWidth = window.innerWidth;
        const tooltipWidth = 192;
        const margin = 8;

        let horizontalAlign = 'left-1/2 -translate-x-1/2';
        let arrowHorizontalAlign = 'left-1/2 -translate-x-1/2';

        const iconCenter = rect.left + rect.width / 2;

        if (iconCenter + tooltipWidth / 2 > screenWidth - margin) {
            horizontalAlign = 'right-0 translate-x-0';
            arrowHorizontalAlign = 'right-2 translate-x-0';
        }
        else if (iconCenter - tooltipWidth / 2 < margin) {
            horizontalAlign = 'left-0 translate-x-0';
            arrowHorizontalAlign = 'left-2 translate-x-0';
        }

        setTooltipAlign(horizontalAlign);
        setArrowAlign(arrowHorizontalAlign);
    };

    return (
        <span className='relative group inline-flex items-center shrink-0' onMouseEnter={handlePosition}>
            <span className='text-gray-500 hover:text-gray-700 text-xs cursor-help px-1'>
                ℹ️
            </span>

            <div className={`absolute bottom-full 
    ${tooltipAlign}
    mb-2 hidden group-hover:block z-50 
    w-48 max-w-[90vw] 
    bg-black text-white text-xs px-2 py-2 rounded shadow-xl 
    leading-tight pointer-events-none`}>

                <div className='flex flex-col gap-1'>
                    {content}
                </div>

                <div className={`absolute top-full ${arrowAlign} border-4 border-transparent border-t-black`}></div>
            </div>
        </span>
    );
}
