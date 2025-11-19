import React, { useContext, useEffect, useState } from 'react'
import { apiGet, apiPut } from '../../utils/apiFetch'
import apiPath from '../../utils/apiPath'
import StaticContentView from './StaticContentView'
import StaticContentList from './StaticContentList'
import AuthContext from 'context/AuthContext'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Buffer } from 'buffer'
import useToastContext from 'hooks/useToastContext'
import EditStaticContent from './EditStaticContent'
import { IoIosAdd } from 'react-icons/io'
import { BiReset } from 'react-icons/bi'
import AddStaticContent from './AddStaticContent'
import OSearch from 'components/reusable/OSearch'

const StaticContent = () => {
  const notification = useToastContext()
  const { user, updatePageName } = useContext(AuthContext)
  const navigate = useNavigate()
  const manager =
    user?.permission?.find(e => e.manager === 'static_page_management') ?? {}
  const { t } = useTranslation()
  const [openEditModal, setOpenEditModal] = useState(false)
  const [isAddMode, setIsAddMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  const [countryList, setCountryList] = useState([])
  const [countryEdit, setCountryEdit] = useState(false)
  const [currentItem, setCurrentItem] = useState('')
  const [countryView, setCountryView] = useState(false)
  const [item, setItem] = useState('')

  const [sort, setSort] = useState({
    sortBy: 'updatedAt',
    sortType: 'desc'
  })

  // edit content navigation function start
  // const handleEdit = async item => {
  //   setCurrentItem(item)
  //   setCountryEdit(!countryEdit)
  //   const newContent = await Buffer.from(item.content, 'base64').toString(
  //     'ascii'
  //   )

  //   const newData = { ...item, content: newContent }
  //   navigate('/static-content/edit', { state: newData })
  // }
  const handleEdit = async (item) => {
    setCurrentItem(item)
    setIsAddMode(false)
    setOpenEditModal(true)

    const newContent = Buffer.from(item.content, 'base64').toString('ascii')
    const newData = { ...item, content: newContent }
    navigate('/static-content/edit', { state: newData })
  }

  const handleView = item => {
    setCurrentItem(item)
    setCountryView(!countryView)
    if (item?.slug === 'faqs') {
      navigate('/static-content/faqs')
    } else {
      navigate('/static-content/view', { state: item })
    }
  }

  const getStaticContent = async () => {
    try {
      const path = apiPath.getStaticContent
      const result = await apiGet(path)
      const response = result?.data?.results
      setCountryList(response)

    } catch (error) {
      console.error('error in get all country list==>>>>', error.message)
    }
  }

  useEffect(() => {
    getStaticContent()
  }, [])



  const userTypes = ['user', 'restaurantOwner', 'deliveryPartner']
  const slugTypes = ['terms-&-conditions', 'privacy-policy', 'open-source-libraries', 'app-version-registration']

  useEffect(() => {
    updatePageName(t('NAV_STATIC_CONTENTS'))
  }, [])

  const andOperator = (condition, text) => {
    return condition && text
  }

  const handelStatusChangeStatic = async details => {
    try {
      const payload = {
        status: details?.status === 'inactive' ? 'active' : 'inactive',
        type: 'staticContent'
      }
      const path = `${apiPath.changeStatus}/${details?._id}`
      const result = await apiPut(path, payload)
      if (result?.status === 200) {
        notification.success(result?.data?.message)
        getStaticContent()
      }
    } catch (error) {
      console.error('error in get all users list==>>>>', error.message)
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 500)
    return () => {
      clearTimeout(timeoutId)
    }
  }, [searchTerm])
  return (
    <div className='bg-bg'>
      <div className='px-3 py-4'>
        <div className='bg-bg border border-border  dark:border-[#ffffff38] rounded-lg  '>
          <div className='border-b border-b-[#E3E3E3]  gap-2 px-4 py-3'>
            <div className='2xl:ml-auto xl:ml-0 lg:pt-0 pt-2'>
              <div className='mt-2'>
                <div className="flex justify-between">
                  <div className="flex items-center lg:pt-0 pt-3 justify-center">
                    <div className='relative flex items-center mb-3'>
                      <OSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} placeholder={t('SEARCH_BY_TITLE')} />
                    </div>
                    {/* <ODateRangePicker handleDateChange={handleDashboardDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} /> */}
                    <div className="flex items-center mb-3 ml-3">
                      <select
                        id="countries"
                        type="password"
                        name="floating_password"
                        className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 rounded-lg border-border  dark:text-[#A5A5A5] focus:outline-none focus:ring-0  peer"
                        placeholder=" "
                      // value={filterData?.status}
                      // onChange={statusPage}
                      >
                        <option defaultValue value="">
                          {t("O_ALL")}
                        </option>
                        <option value="active">{t("O_ACTIVE")}</option>
                        <option value="inactive">{t("O_INACTIVE")}</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      // onClick={() => handleResetDashboard()}
                      className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2"
                      title={t("O_RESET")}
                    >
                      <BiReset size={18} /> {t("O_RESET")}
                    </button>
                  </div>
                  <button
                    title={t('ADD_STACTIC_CONTENT')}
                    className='bg-btnBg mb-0 flex text-sm px-4 flex gap-2 ml-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-btnBg/30 whitespace-nowrap'
                    onClick={() => navigate('/static-content/add', { state: { userTypes, slugTypes } })}
                  >
                    <IoIosAdd size={20} /> {t('ADD_STACTIC_CONTENT')}
                  </button>

                </div>

              </div>
            </div>
          </div>
          <StaticContentList
            countryList={countryList}
            getStaticContent={getStaticContent}
            page={1}
            handleEdit={handleEdit}
            handleView={handleView}
            currentItem={currentItem}
            countryView={countryView}
            handelStatusChange={handelStatusChangeStatic}
            setSort={setSort}
            sort={sort}
            manager={manager}
          />
          {andOperator(
            countryView,
            <StaticContentView
              countryView={countryView}
              currentItem={currentItem}
              handleView={handleView}
            />
          )}

          {openEditModal && (

            <EditStaticContent
              userTypes={userTypes}
              currentItem={currentItem}
              getStaticContent={getStaticContent}
            />

          )}


        </div>
      </div>
    </div>

  )
}

export default StaticContent
