import React from 'react';
import { WrapperInputStyle } from './style';

const InputForm = ({ placeholder = 'Nhập text', value, handleOnchange, type = 'text', style }) => {

  const handleOnchangeInput = (e) => {
    if (handleOnchange) {
      handleOnchange(e.target.value);
    }
  };

  return (
    <WrapperInputStyle
      placeholder={placeholder}
      value={value}             // ✔ value đúng
      type={type}               // ✔ truyền type
      style={style}             // ✔ truyền style
      onChange={handleOnchangeInput} 
    />
  );
};

export default InputForm;
