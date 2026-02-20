import React, { InputHTMLAttributes } from 'react';
import BobatronContainer from '@/src/ui/BobatronContainer';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input: React.FC<InputProps> = (props) => {
    return (
        <BobatronContainer
            {...props}
            as="input"
            className={`
                flex items-center min-w-[250px] min-h-10 h-10 gap-2 pl-2.5 pr-2.5 bg-[#FFFFFF] rounded-[10px]
                transition-[background-color] duration-300 -hover:bg-[#D9D9D9] -focus:bg-[#D9D9D9] cursor-pointer 
                ${props.className || ''}
            `}
        />
    );
};

export default Input;
