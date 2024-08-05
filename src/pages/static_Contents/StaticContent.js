import React, { useContext, useEffect, useState } from 'react'
import { apiGet, apiPut } from '../../utils/apiFetch'
import apiPath from '../../utils/apiPath'
import dayjs from 'dayjs'
import StaticContentView from './StaticContentView'
import StaticContentList from './StaticContentList'
import AuthContext from 'context/AuthContext'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Buffer } from 'buffer'
import OSearchStatic from 'components/reusable/OSearch'
import helpers from 'utils/helpers'
import useToastContext from 'hooks/useToastContext'
import { BiReset } from 'react-icons/bi'

const StaticContent = () => {
  const notification = useToastContext()
  const { user, updatePageName } = useContext(AuthContext)
  const navigate = useNavigate()
  const ternaryCondition = (condition, first, second) => {
    return condition ? first : second
  }
  const manager =
    user?.permission?.find(e => e.manager === 'static_page_management') ?? {}
  const { t } = useTranslation()
  const [page, setPage] = useState(1)

  const [countryList, setCountryList] = useState([])
  const [countryEdit, setCountryEdit] = useState(false)
  const [currentItem, setCurrentItem] = useState('')
  const [countryView, setCountryView] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [isInitialized, setIsInitialized] = useState(false)
  const [filterData, setFilterData] = useState({
    status: '',
    searchkey: '',
    startDate: '',
    endDate: '',
    isReset: false,
    isFilter: false
  })
  const [sort, setSort] = useState({
    sortBy: 'updatedAt',
    sortType: 'desc'
  })

  // edit content navigation function start
  const handleEdit = async item => {
    setCurrentItem(item)
    setCountryEdit(!countryEdit)
    const newContent = await Buffer.from(item.content, 'base64').toString(
      'ascii'
    )

    const newData = { ...item, content: newContent }
    navigate('/static-content/edit', { state: newData })
  }
  // edit content navigation function end


  // view content function start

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


  useEffect(() => {
    updatePageName(t('NAV_STATIC_CONTENTS'))
  }, [])

  const andOperator = (condition, text) => {
    return condition && text
  }



  //  status change start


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
  return (
    <div className='bg-[#F9F9F9] dark:bg-slate-900'>
      <div className='px-3 py-4'>
        <div className='bg-white border border-[#E9EDF9]  dark:border-[#ffffff38] rounded-lg dark:bg-slate-800'>
          <StaticContentList
            countryList={countryList}
            getStaticContent={getStaticContent}
            page={page}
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

          {andOperator(
            countryEdit,
            <staticContentEdit
              handleEdit={handleEdit}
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
