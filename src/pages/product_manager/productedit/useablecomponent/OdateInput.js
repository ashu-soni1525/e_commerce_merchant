import React from 'react';
import { useFormContext } from 'react-hook-form';

const ODateInput = ({ 
  name, 
  inputLabel, 
  placeholder, 
  register, 
  errors, 
  labelType = false,
  wrapperClassName = '',
  ...rest 
}) => {
  const { register: formRegister } = useFormContext();

  return (
    <div className={wrapperClassName || 'relative z-0 mb-6 w-full group'}>
      <label
        htmlFor={name}
        className='block mb-2 text-sm font-medium text-gray-700'
      >
        {inputLabel}
        {labelType && <span className='text-red-500'>*</span>}
      </label>
      
      <input
        type="date"
        id={name}
        className="border-2 border-gray-300 bg-white text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
        placeholder={placeholder}
        {...(register || formRegister(name))}
        {...rest}
      />
      
      {errors && errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );
};

export default ODateInput;