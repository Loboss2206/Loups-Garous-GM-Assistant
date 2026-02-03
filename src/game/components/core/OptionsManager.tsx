import ToolTip from '../UI/ToolTip';
import { useEffect } from 'react';
import { useOptionsDefinitions } from '../../../constants';
import { useTextes } from '../../../TextContext';

import {
  OptionsManagerProps
} from '../../types/props/components/OptionsManagerProps';

function OptionsManager({ options, setOptions }: OptionsManagerProps) {
  const { textes } = useTextes();
  const OPTIONS_DEFINITIONS = useOptionsDefinitions();

  useEffect(() => {
    if (!options || options.length === 0) {
      setOptions(
        OPTIONS_DEFINITIONS.map(opt => ({
          ...opt,
          enabled: opt.enabled ?? false,
        }))
      );
    }
  }, [OPTIONS_DEFINITIONS, options, setOptions]);

  function toggleOption(optionId, enabled: boolean) {
    setOptions(prev =>
      prev.map(o =>
        o.id === optionId ? { ...o, enabled: enabled } : o
      )
    );
  }

  return (
    <div className='bg-gray-200 p-4 rounded-lg mb-4'>

      <h2 className='font-semibold mb-2'>{textes.common.optionsManager.title}</h2>
      <p className='italic text-gray-600 mb-4'>{textes.common.optionsManager.description}</p>

      <div className='flex flex-col gap-2 mt-2'>

        {
          OPTIONS_DEFINITIONS.map((opt) => {
            const isEnabled = options.some(o => o.id === opt.id && o.enabled);

            return (
              <div
                key={opt.id}
                className='flex items-center justify-between bg-green-50 p-2 rounded shadow-sm gap-4'
              >
                <div className='flex items-center'>
                  <span>
                    {opt.name}
                    <ToolTip content={opt.description} />
                  </span>
                </div>


                <div className='flex gap-2'>
                  <button
                    className={
                      'px-2 py-1 rounded font-semibold ' +
                      (isEnabled
                        ? 'bg-green-300 text-black'
                        : 'bg-gray-300 text-gray-600 hover:bg-green-200')
                    }
                    onClick={() => toggleOption(opt.id, true)}
                  >
                    ON
                  </button>

                  <button className={
                    'px-2 py-1 rounded font-semibold ' +
                    (!isEnabled
                      ? 'bg-red-300 text-black'
                      : 'bg-gray-300 text-gray-600 hover:bg-red-200')
                  }
                    onClick={() => toggleOption(opt.id, false)}
                  >
                    OFF
                  </button>
                </div>
              </div>
            );
          })}

      </div>
    </div>
  );
}

export default OptionsManager;