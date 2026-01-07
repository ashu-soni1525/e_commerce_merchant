import React, { useState } from 'react'
import { apiPost } from '../../utils/apiFetch'
import { useTranslation } from 'react-i18next'
import useToastContext from 'hooks/useToastContext'
import { IoIosAdd } from 'react-icons/io'
import { useForm } from "react-hook-form"
import OInputField from "components/reusable/OInputField"
import { MdClose } from 'react-icons/md'
import apiPath from 'utils/apiPath'
import { BiSupport } from 'react-icons/bi'


const MerchantSupport = () => {
  const notification = useToastContext()
  const { t } = useTranslation()
  // const [openModal, setOpenModal] = useState(false)

  // Form handling
  const {
    register,clearErrors,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  })

  // Form submit handler
  const onSubmit = async (data) => {
    try {
      const payload = {
        title: data.title.trim(),
        description: data.description.trim(),
      }

      const result = await apiPost(apiPath.merchantSupport, payload)

      if (result?.data?.success === true) {
        notification.success(result.data?.message || 'Merchant support added successfully')
        // handleCloseModal()
        reset();
      } else {
        notification.error(result?.data?.message || 'Operation failed')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      notification.error('Failed to add merchant support')
    }
  }

  // Open modal
  // const handleOpenModal = () => {
  //   setOpenModal(true)
  //   reset() // Reset form to empty state
  // }

  // Close modal
  // const handleCloseModal = () => {
  //   setOpenModal(false)
  //   reset()
  // }

  return (
    <div className=''>
      {/* <div className='px-3 py-4'>
        <div className='bg-white border border-border rounded-lg'>
          <div className='p-6 text-center'>
            <button
              title={t('ADD_MERCHANT_SUPPORT')}
              className='bg-btnBg flex text-sm px-6 py-3 rounded-lg items-center border border-transparent text-white hover:bg-btnBg/30 mx-auto'
              // onClick={handleOpenModal}
            >
              <BiSupport size={20} className="mr-2" />
              {t('ADD_MERCHANT_SUPPORT')}
            </button>
          </div>
        </div>
      </div> */}

      {/* Add Modal */}

        <div className=" p-4  bg-opacity-50">
          <div className="bg-bg text-text rounded-2xl shadow-xl w-full h-[90vh] p-6 border border-gray-200 animate-scaleIn">
            {/* MODAL HEADER */}
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h2 className="text-xl font-semibold text-text">
                {t('ADD_MERCHANT_SUPPORT')}
              </h2>
              <button
                // onClick={handleCloseModal}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close modal"
              >
                {/* <MdClose size={24} className="text-gray-500" /> */}
              </button>
            </div>

            {/* MODAL CONTENT */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <OInputField
                wrapperClassName="relative z-0 mb-4 w-full group"
                name="title"
                inputLabel={
                  <>
                    {t("TITLE")}
                    <span className="text-red-500">*</span>
                  </>
                }
                type="text"
                autoFocus
                register={register("title", {
                  required: "Title is required",
                  minLength: {
                    value: 3,
                    message: "Title must be at least 3 characters"
                  },
                   pattern: {
                                value: /^[a-zA-Z ]+$/,
                                message: "Special characters are not allowed",
                            },
                            onChange: (e) => {
                                // remove special characters if pasted
                                e.target.value = e.target.value.replace(/[^a-zA-Z ]/g, "");
                                clearErrors("title");
                            },
                })}
                errors={errors}
              />

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  {t("DESCRIPTION")} <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full border text-text bg-bg border-gray-300 rounded-lg p-3 min-h-[120px] focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  {...register("description", {
                    required: "Description is required",
                    minLength: {
                      value: 10,
                      message: "Description must be at least 10 characters"
                    }
                  })}
                  placeholder="Enter description of the merchant support request..."
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                )}
              </div>

              {/* MODAL FOOTER */}
              <div className="flex justify-end gap-3  pt-6 border-t">
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  // onClick={handleCloseModal}
                >
                  {t("CANCEL")}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-btnBg  text-white rounded-lg hover:bg-btnBg/90 transition-colors font-medium"
                >
                  {t("SUBMIT")}
                </button>
              </div>
            </form>
          </div>
        </div>
      
    </div>
  )
}

export default MerchantSupport