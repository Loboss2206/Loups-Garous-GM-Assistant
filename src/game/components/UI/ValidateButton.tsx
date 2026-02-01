import {
    ValidateButtonProps
} from '../../types/props/components/ValidateButtonProps';

export default function ValidateButton({ functionOnValid, disabledExpression, textButton }: ValidateButtonProps) {
    return (
        <button
            type='button'
            onClick={functionOnValid}
            disabled={disabledExpression}
            className={`m-auto sm:px-14 sm:py-2 px-6 py-1.5 rounded-xl text-lg text-white transition-colors shadow-md mt-4 ${!disabledExpression
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-gray-400 cursor-not-allowed'
                }`}
        >
            {textButton}
        </button>
    );
}
