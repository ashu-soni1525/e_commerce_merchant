import React from 'react' 
import { useTranslation } from 'react-i18next' 
import { isEmpty } from 'lodash'
import helpers from '../../utils/helpers' 
import ORatingTableHead from 'components/reusable/OTableHead'

const RatingTable = ({ rating, page, sort, setSort}) => {
  const { t } = useTranslation()  
 


  return (
    <div className='p-3'>
      <div className='overflow-x-auto rounded-lg border relative'>
        <table className='dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]'>
          <thead className='text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400'>
            <tr>
              <th scope='col' className='py-3 px-6'>
              {t('S.NO')}
              </th>  
              <ORatingTableHead sort={sort} name={"CUSTOMER_NAME"} fieldName={"name"} setSort={setSort} /> 
              <ORatingTableHead sort={sort} name={"CUSTOMER_ID"} fieldName={"userId"} setSort={setSort} /> 
              <ORatingTableHead sort={sort} name={"RATING_IN_STARS"} fieldName={"rating"} setSort={setSort} /> 
              <ORatingTableHead sort={sort} name={"CUSTOMER_Review"} fieldName={"description"} setSort={setSort} /> 
              <ORatingTableHead sort={sort} name={"CREATED_DATE"} fieldName={"createdAt"} setSort={setSort} />  
            </tr>
          </thead>
          <tbody>
            {
              rating?.map((item, i) => (
                <tr
                  key={i}
                  className='bg-white border-b dark:bg-gray-800 dark:border-gray-700'
                > <th
                  scope='row'
                  className='py-2 px-4 border-r font-medium text-gray-900  dark:text-white'
                >
                    {i + 1 + 10 * (page - 1)}
                  </th>  
                   
                  <td className='py-2 px-4 border-r'>{item?.name}</td> 
                  <td className='py-2 px-4 border-r'>{item?.userId}</td>  
                  <td className='py-2 px-4 border-r'>{item?.rating}</td>  
                  <td className='py-2 px-4 border-r'>{item?.description}</td>  
                  <td className='py-2 px-4 border-r'>{helpers.getFormattedDate(item?.createdAt)}</td>   
                </tr>
              ))}
            {isEmpty(rating) ? (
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

export default RatingTable
