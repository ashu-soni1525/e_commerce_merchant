import React, { useState } from 'react'
import { apiPost, apiPut } from '../../utils/apiFetch'
import apiPath from '../../utils/apiPath'
import { useForm, Controller } from 'react-hook-form'
import useToastContext from 'hooks/useToastContext'
import { useTranslation } from 'react-i18next'
import OInputField from 'components/reusable/OInputField'
import { preventMaxInput } from 'utils/validations'
import FormValidation from '../../utils/formValidation'
import OButton from 'components/reusable/OButton'
import { Link } from 'react-router-dom'
import ReactQuill from 'react-quill'
import { useLocation, useNavigate } from 'react-router'
import { FaEdit } from 'react-icons/fa'
import helpers from 'utils/helpers'
import { startCase } from 'lodash'
import { IoCaretBackCircleOutline } from 'react-icons/io5'
import ErrorMessage from 'components/ErrorMessage'
import { v4 as uuidv4 } from 'uuid';

export default function AddEditEmail() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const formValidation = FormValidation()
  const editItem = location?.state?.item
  const type = location?.state?.type
  const notification = useToastContext()
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm({
    mode: 'onChange',
    shouldFocusError: true,
    defaultValues: {
      title: editItem?.title,
      subject: editItem?.subject
    }
  })

  const handleSubmitForm = async data => {
    try {
      setIsLoading(true)
      let path
      let result
      const paylod = { ...data }
      if (location?.pathname === '/email-manager/add') {
        path = apiPath.emailTemplate
        result = await apiPost(path, paylod)
      } else if (location?.pathname === '/email-manager/edit') {
        path = apiPath.emailTemplate + '/' + editItem._id
        result = await apiPut(path, paylod)
      }

      if (result.data.success) {
        notification.success(result?.data.message)
        navigate('/email-manager')
      } else {
        notification.error(result?.data.message)
      }
    } catch (error) {
      console.error('error in get all users list==>>>>', error)
      notification.error(error.message)
    }
    setIsLoading(false)
  }

  const QuillEditor = ({
    name,
    controlField,
    defaultValue,
    placeholder,
    readOnly
  }) => {
    return (
      <div className='md:py-4 sm:px-2 sm:py-3 md:px-7 px-2'>
        <Controller
          name={name}
          control={controlField}
          defaultValue={defaultValue}
          rules={{
            required:t("CONTENT_IS_REQUIRED"),
            validate: (value) => {
              const strippedContent = value.replace(/<[^>]*>?/gm, '').trim(); // Remove HTML tags and trim whitespace
            return strippedContent.length > 0 || t("CONTENT_IS_REQUIRED");
            }
          }}
          render={({ field }) => (
            <>
              <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                {name === 'description' ? 'Content' : 'Keyword'}
                {name === 'description' && (
                  <span className='text-red-500'>*</span>
                )}
              </label>
              <ReactQuill
                modules={{
                  toolbar: [
                    [{ header: '1' }, { header: '2' }, { font: [] }],
                    [{ size: [] }],
                    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                    [
                      { list: 'ordered' },
                      { list: 'bullet' },
                      { indent: '-1' },
                      { indent: '+1' }
                    ],
                    ['link', 'image', 'video'],
                    ['clean']
                  ]
                }}
                theme='snow'
                placeholder={placeholder}
                {...field}
                readOnly={readOnly}
              />
              <ErrorMessage message={errors?.[name]?.message} />
            </>
          )}
        />
      </div>
    )
  }
  let labelName = location?.pathname === '/email-manager/edit' ? 'Edit' : 'Add'
  let submitButton = isLoading ? (
    <div className='spinner-container bg-LightBlue text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150'>
      <div className='loading-spinner' />
    </div>
  ) : (
    <OButton
      extraClasses={'!px-6 '}
      label={
        <><FaEdit size={15} className='mr-2' /> {labelName}</>
      }
      title={labelName}
      type='submit'
      loading={isLoading}
    />
  )
  return (
    <form onSubmit={handleSubmit(handleSubmitForm)} method='post'>

      <div className='outer-boarder'>

        <div className='headerForm  bg-[#2f2f31] '>
          {type === 'edit' ? 'Edit' : 'View'} {t('AN_EMAIL_TEMPLATE')}
        </div>
        <div className='relative p-6  pb-0 flex-auto'>
          <div className='grid grid-cols-2'>
            <div className='md:py-4 sm:py-3 px-2'>
              <OInputField
                wrapperClassName='relative z-0  w-full group'
                name='title'
                inputLabel={
                  <>
                    {t('TEMPLATE_NAME')}<span className='text-red-500'>*</span>
                  </>
                }
                type='text'
                autoFocus
                style={{ cursor: 'not-allowed' }}

                maxLength={500}
                onInput={e => preventMaxInput(e, 500)}
                register={register('title', formValidation.title)}
                errors={errors}
                disable
              />
            </div>
            <div className='md:py-4 sm:py-3 px-2'>
              <OInputField
                wrapperClassName='relative z-0   w-full group'
                name='subject'
                inputLabel={
                  <>
                    {t('O_SUBJECT')}<span className='text-red-500'>*</span>
                  </>
                }
                type='text'
                maxLength={500} 
                register={register('subject', formValidation.subject)}
                errors={errors}
                disable={type === 'view'}
              />
            </div>
          </div>
        </div>
        <QuillEditor
          name='description'
          controlField={control}
          defaultValue={editItem?.description}
          placeholder='Write something...'
          readOnly={type === 'view'}
        />

        {helpers.ternaryCondition(editItem?.keywordList?.length, <div className="md:py-5 sm:px-2 sm:py-3 md:px-7 px-2">
          <div className="">
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"></label>
            <b className='text-sm'>{t('O_KEYWORD')}:</b>
            <div className="grid grid-cols-3 gap-5 mt-3">
              {editItem?.keywordList?.map((info, i) => {
                return (
                  <div className="bg-gray-200 border  w-full cursor-pointer rounded-sm w-1/2 grid grid-cols-12 bg-white  p-3 gap-2 items-center" key={uuidv4()}>
                    <div className="col-span-11">
                      <p className="text-black-600 font-semibold">{helpers.orOperator(info?.title, 'N/A')}</p>
                      <p className="text-sm text-gray-800 font-light">{helpers.orOperator(startCase(info?.description), 'N/A')}</p>
                    </div>
                  </div>
                )
              })}

            </div>
          </div>
        </div>, '')}

        <div className='flex items-center justify-center p-3 mt-3 border bg-[#cbd5e13a]  rounded-b'>
          <Link to='/email-manager'>
            <button
              className='text-black bg-[#E1E1E1] font-normal px-6 flex gap-2 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150'
              type='button'
              title={t('O_BACK')}
            >
               <IoCaretBackCircleOutline size={18}/>{t('O_BACK')}
            </button>
          </Link>

          {submitButton}
        </div>
      </div>
    </form>
  )
}
