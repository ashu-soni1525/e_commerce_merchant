import React from 'react'
import helpers from 'utils/helpers'
function OSelect({ id, name, value, onChange, options, placeholder, inputClass, t }) {
    return (
        <select
            id={id}
            className="block p-2 w-full text-sm  border-2 dark:border-[#fff] text-[#A5A5A5] bg-transparent  rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
            // className={`block p-2 w-full text-sm text-themeDark bg-transparent border-2 ${inputClass ? inputClass : ''} rounded-lg border-[#DFDFDF]  dark:text-themeDark focus:outline-none focus:ring-0 peer`}
            // className={`block p-2 w-full text-sm  border-2  ${inputClass ? inputClass : ''} dark:border-[#fff] text-[#A5A5A5] bg-transparent  rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600`}
            placeholder={placeholder}
            name={name}
            onChange={onChange}
            value={value}
        >
            {helpers.andOperator(placeholder, <option defaultValue value=''>
                {t(placeholder)}
            </option>)}
            {options.map((option) => (
                <option key={option.label} value={option.value}>
                    {t(option.label)}
                </option>
            ))}
        </select>
    )
}

export default OSelect