import { useTextes } from '../../../TextContext';
import { Event } from '../../types/Event';

const EventLogger = ({ events }: { events: Event[] }) => {
  const { textes } = useTextes();

  return (
    <div className='bg-gray-100 p-4 rounded-lg mb-4 mt-4'>
      <h2 className='font-semibold'>{textes.common.events.title}</h2>
      <div className='mt-2 space-y-1 max-h-36 overflow-auto'>
        {events.slice().reverse().map((ev, idx) => (
          <div key={idx} className='text-sm p-1 border rounded bg-white'>
            <div className='text-xs text-gray-400'>{ev.time}</div>
            {ev.type !== '' && <div className='font-medium'>{ev.type}</div>}
            <div className='text-sm'>{ev.message || JSON.stringify(ev)}</div>
          </div>
        ))}
        {events.length === 0 && <div className='text-sm text-gray-500'>{textes.common.events.noEvents}</div>}
      </div>
    </div>
  );
};

export default EventLogger;