import React, { useContext, useEffect } from 'react'
import { apiPut } from '../../utils/apiFetch'
import apiPath from 'utils/apiPath'
import dayjs from 'dayjs'
import useToastContext from 'hooks/useToastContext'
import { AiFillEdit, AiFillEye } from 'react-icons/ai'
import { useTranslation } from 'react-i18next'
import { BsArrowUpShort } from 'react-icons/bs'
import AuthContext from 'context/AuthContext'
import { isEmpty, startCase } from 'lodash'
import helpers from '../../utils/helpers' 
import OTableHead from 'components/reusable/OTableHead'

const CategoryTable = ({ country, allSubAdmin, page, sort, setSort, setADDShowModal, setSelectedItem, setType, manager }) => {
  const { t } = useTranslation() 
  const { user } = useContext(AuthContext)
  const notification = useToastContext()

  const handelStatusChange = async item => {
    try {
      const payload = {
        status: item?.status === 'inactive' ? 'active' : 'inactive'
      }
      const path = `${apiPath.categoryStatus}/${item?._id}`
      const result = await apiPut(path, payload)
      if (result?.status === 200) {
        notification.success(result.data.message)
        allSubAdmin({ statusChange: 1 })
      }
    } catch (error) {
      console.error('error in get all sub admin list==>>>>', error.message)
    }
  }

  const tableColumns = (label, key) => (
    <th
                scope='col'
                className='py-3 px-6 cursor-pointer'
                onClick={() => {
                  if (sort.sortKey === key && sort.sortType === 'asc') {
                    setSort({
                      sortKey: key,
                      sortType: 'desc'
                    })
                  } else {
                    setSort({
                      sortKey: key,
                      sortType: 'asc'
                    })
                  }
                }}
              >
                <div className='justify-start flex '>
                  <span>{label} </span>
                  <span>
                    {sort.sortKey === key &&
                      sort.sortType === 'asc' && (
                        <BsArrowUpShort className='w-4 h-4' />
                      )}
                    {sort.sortKey === key &&
                      sort.sortType === 'desc' && (
                        <BsArrowUpShort className='rotate-180 w-4 h-4' />
                      )}
                  </span>
                </div>
              </th>
  )


  return (
    <div className='p-3'>
      <div className='overflow-x-auto rounded-lg border relative'>
        <table className='dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]'>
          <thead className='text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400'>
            <tr>
              <th scope='col' className='py-3 px-6'>
              {t('S.NO')}
              </th> 
              <th scope="col" className="text-center py-3 px-6 ">
                  {t("CATEGORY_IMAGE")}
                </th>
              <th scope='col' className='py-3 text-left px-6 '>
                {t('CLASSIFICATION_OF_CATGORY')}
              </th>  
              <OTableHead sort={sort} name={"CATEGORY_NAME"} fieldName={"name"} setSort={setSort} /> 
              {(user?.permission?.[12]?.add ||
                user?.permission?.length === 0) && (
                  <th scope='col' className='text-center py-3 px-6 '>
                    {t('O_STATUS')}
                  </th>
                )}
              <th scope='col' className='py-3 px-6 text-center'>
                {t('O_ACTION')}
              </th>
            </tr>
          </thead>
          <tbody>
            {
              country?.map((item, i) => (
                <tr
                  key={i}
                  className='bg-white border-b dark:bg-gray-800 dark:border-gray-700'
                > <th
                  scope='row'
                  className='py-2 px-4 border-r font-medium text-gray-900  dark:text-white'
                >
                    {i + 1 + 10 * (page - 1)}
                  </th>  
                   
                  <td className="py-2 px-3 border-r flex justify-center"><img src={item?.file || '/images/user.png'} className='h-20 w-20 rounded-full' alt="category"/></td>
                  <td className='py-2 px-4 border-r'>{startCase(item?.categoryType)}</td> 
                  <td className='py-2 px-4 border-r'>{item?.name}</td>  
                  {(user?.permission?.[12]?.add ||
                    user?.permission?.length === 0) && (
                      <td className='py-2 px-4 border-r text-center'>
                        <label
                          className='inline-flex relative items-center cursor-pointer'
                          title={`${item?.status === 'active' ? 'Active' : 'Inactive'
                            }`}
                        >
                          <input
                            type='checkbox'
                            className='sr-only peer'
                            checked={item?.status === 'active'}
                            onChange={e =>
                              helpers.alertFunction(
                                `Are you sure you want to ${e.target.checked ? 'active' : 'inactive'
                                } "${item.name}"?`,
                                item,
                                handelStatusChange
                              )
                            }
                          />
                          <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo" />
                        </label>
                      </td>
                    )}
                  <td className='py-2 px-4 border-l'>
                    <div className=''>
                      <ul className='flex justify-center'>
                        {(manager?.add ||
                          user.permission?.length === 0) && (
                            <li
                              onClick={()=>{
                                setADDShowModal(true)
                                setSelectedItem(item)
                                setType("edit")
                              }}
                              className='px-4 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent'
                            >
                              <a >
                                {' '}
                                <AiFillEdit className='cursor-pointer w-5 h-5 text-slate-600' />
                              </a>
                            </li>
                          )}
                          {(manager?.view ||
                          user.permission?.length === 0) && (
                            <li
                              onClick={()=>{
                                setADDShowModal(true)
                                setSelectedItem(item)
                                setType("view")
                              }}
                              className='px-4 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent'
                            >
                              <a >
                                {' '}
                                <AiFillEye className='cursor-pointer w-5 h-5 text-slate-600' />
                              </a>
                            </li>
                          )}
                      </ul>
                    </div>
                  </td>
                </tr>
              ))}
            {isEmpty(country) ? (
              <tr className='bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700'>
                <td className='py-4 px-6' colSpan={12}>
                  {t('O_NO_RECORD_FOUND')}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CategoryTable
