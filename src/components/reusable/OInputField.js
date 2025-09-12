import ErrorMessage from 'components/ErrorMessage'
import { capitalize } from 'lodash'
import React from 'react'
import { useTranslation } from 'react-i18next'
import helpers from 'utils/helpers'
import { v4 as uuidv4 } from 'uuid';

const OInputField = props => {
  const {
    wrapperClassName,
    name,
    businessMargin,
    inputLabel,
    selectOptions,
    type,
    labelType,
    placeholder,
    maxLength = 50,
    register,
    disable,
    errors,
    inputClass,
    ...rest
  } = props
  const {t} = useTranslation();
  switch (type) {
    case 'hidden':
      return (
        <input
          type={type}
          name={name}
          id={name}
          {...register}
          {...rest}
          disabled={disable}
        />
      )
    case 'text':
    case 'url':
    case 'email':
    case 'password':
      return (
        <div className={wrapperClassName || 'relative z-0 mb-6 w-full group'}>
          <label
            htmlFor={name}
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            {inputLabel}
            {labelType && <span className='text-red-500'>*</span>}
          </label>
          <input
            name={name}
            type={type}
            className={` border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 `}
            placeholder={placeholder || ' '}
            maxLength={maxLength}
            id={name}
            {...register}
            {...rest}
            disabled={disable}
          />

          <ErrorMessage message={errors?.[name]?.message} />
        </div>
      )

    case 'textarea':
      return (
        <div className={wrapperClassName || 'relative z-0 mb-6 w-full group'}>
          <label
            htmlFor={name}
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            {inputLabel}
            {labelType && <span className='text-red-500'>*</span>}
          </label>
          <textarea
            type={type}
            name={name}
            id={name}
            className={`block py-4 px-3 w-full text-sm text-gray-900 bg-transparent border-2 rounded-lg border-[#DFDFDF] appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0  peer ${disable ? 'bg-customGray' : ''}`}
            placeholder={placeholder || ' '}
            maxLength={maxLength}
            {...register}
            {...rest}
            disabled={disable}
          />

          <ErrorMessage message={errors?.[name]?.message} />
        </div>
      )

    case 'select':
      return (
        <>
          <div className={helpers.orOperator(wrapperClassName , 'relative z-0 mb-6 w-full group')}>
            <select
              id={name}
              className={`${helpers.orOperator(inputClass, 'block py-4 px-3 w-full text-sm text-gray-900 bg-transparent border-2 rounded-lg border-[#DFDFDF] appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0  peer')}`}
              placeholder=' '
              {...register}
              {...rest}
              disabled={disable}
            > 
              <option value={""}>{t("SELECT")}{" "}{capitalize(name)}</option>
              {selectOptions?.map(item => (
               <option key={uuidv4()} value={item}>{item}</option>
              ))}
            </select>
            {helpers.andOperator(inputLabel,
              <label
                htmlFor={name}
                className='peer-focus:font-normal absolute text-sm text-[#A5A5A5] dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 left-3 bg-white p-2 z-10 origin-[2] peer-focus:left-0 peer-focus:text-[#A5A5A5] peer-focus:text-lg peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8'
              >
                {inputLabel}
                {labelType && <span className='text-red-500'>*</span>}
              </label>)}
          </div>

          <ErrorMessage message={errors?.[name]?.message} />
        </>
      )

    case 'number':
      return (
        <>
          <div className={wrapperClassName || 'relative z-0 mb-6 w-full group'}>
            <label
              htmlFor={name}
              className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
            >
              {inputLabel}
              {labelType && <span className='text-red-500'>*</span>}
            </label>
            <input
              type={type}
              id={name}
              maxLength={maxLength}
              className=' border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
              placeholder={placeholder || ' '}
              {...register}
              {...rest}
              disabled={disable}
            />

            <ErrorMessage message={errors?.[name]?.message} />
          </div>
        </>
      )


    case 'checkbox':
      return (
        <>
          <div className={wrapperClassName || ''}>
            {inputLabel && <label
              htmlFor={name}
              className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
            >
              {inputLabel}
              {labelType && <span className='text-red-500'>*</span>}
            </label>}
            <input
              type={type}
              id={name}
              {...register}
              {...rest}
              disabled={disable}
            />

            <ErrorMessage message={errors?.[name]?.message} />
          </div>
        </>
      )

    default:
      return <div>Please provide some input props.</div>
  }
}

export default OInputField
