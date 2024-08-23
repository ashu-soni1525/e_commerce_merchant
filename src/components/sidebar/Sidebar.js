import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import AuthContext from '../../context/AuthContext'
import Dashboard from '../../assets/images/sidebar_icon1.svg'
import SubAdmin from '../../assets/images/sub-admin-manager.svg' 
import Product from '../../assets/images/icons8-management-100.png' 
import Category from '../../assets/images/icons8-categories-100.png' 
import subCategory from '../../assets/images/icons8-folder-tree-64.png' 
import customer from '../../assets/images/icons8-consumer-50.png' 
import supplier from '../../assets/images/icons8-provider-50.png' 
import notificationManager from '../../assets/images/Notification-manager.svg'
import manageStaticContents from '../../assets/images/manage-static-contents.svg'
import globalSettings from '../../assets/images/global-settings.svg'
import faqs from '../../assets/images/faqs.svg'
import emailManager from '../../assets/images/email-manager.svg'
import Logout from '../../assets/images/logout.svg'
import { useTranslation } from 'react-i18next'
import logoImage from '../../assets/images/logo-admin.png'
import Swal from 'sweetalert2' 

import helpers from 'utils/helpers'

const classNames = require('classnames')

const Sidebar = () => {
  const { t } = useTranslation()
  const { logoutUser, user, sidebarStatus, updatePageName } =
    useContext(AuthContext)

  const generateNavLink = (to, label, icon) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        classNames(
          'flex items-center px-4 lg:px-7 py-4 hover:bg-sideBarNavActiveColor hover:text-gradientTo',
          {
            'bg-white': isActive,
            'text-black': isActive,
            active: isActive
          }
        )
      }
      onClick={() => updatePageName(t(label))}
    >
      {icon && <span className='mr-2'>{icon}</span>}
      {t(label)}
    </NavLink>
  )

  const handleLogout = () => {
    Swal.fire({
      html: "<b>Are you sure you want to logout?</b>",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    }).then((result) => {
      if (result.isConfirmed) {
        logoutUser()
      }
    });


  }

  const checkSidebarPermission = arg => {
    if (!user) {
      return false
    }
    const localPermissions = [...user?.permission]

    if (user?.permission?.length === 0) {
      return true
    }
    const perIndex = localPermissions?.findIndex(item => item?.manager === arg)
    if (perIndex < 0) {
      return false
    }
    if (localPermissions?.[perIndex]?.view) {
      return true
    }

    return false
  }

  const andOperator = (condition, text) => {
    return condition && text
  }

  const SidebarNavItem = ({ permission, path, label, imgSrc,icon }) => {
    const navLink = generateNavLink(
      path,
      label,
      helpers.orOperator(icon,<img
        src={imgSrc}
        className="max-w-[18px]"
        title={t(label)}
        alt=""
      />)
    );

    if (permission) {
      return andOperator(checkSidebarPermission(permission), navLink);
    }

    return navLink;
  };


  if (!user) {
    <></>
  }

  return (
    <div
      className={`sidebar lg:block z-10   ${sidebarStatus === 'open' ? 'block' : 'sidebarHide'
        } bg-gradient-to-t from-gradpurple to-gradientFrom w-[220px] xl:w-[280px] fixed h-full overflow-y-auto`}
    >
      <div className='text-sideBarNavColor'>
        <Link
          to='/dashboard'
          onClick={() => updatePageName('Dashboard')}
          className={`px-2 py-8 w-full text-center flex justify-center ${sidebarStatus === 'open' ? 'showToggle' : ''}`}
        >
          {/* <img
            src={logoImage}
            className='inline max-w-[187px]'
            alt=''
          /> */}
          <h1 className="text-center text-[40px] font-bold dark:text-white">
          Quotes for it
            </h1>
        </Link>
        <div className='profile text-center'>
          <small className='block text-sm'>Welcome</small>
          <strong className='block text-lg overflow-hidden text-ellipsis px-2 whitespace-nowrap '>
            {user?.firstName + ' ' + user?.lastName}
          </strong>
        </div>

        <nav className='pt-4 pb-5 flex flex-col justify-center font-normal text-xs overflow-y-auto'>
          <SidebarNavItem
            path="/dashboard"
            label="NAV_DASHBOARD"
            imgSrc={Dashboard}
          />
          <SidebarNavItem
            permission="subAdmin_manager"
            path="/sub-admin-manager"
            label="SUB_ADMIN_MANAGERS"
            imgSrc={SubAdmin}
          /> 
          <SidebarNavItem
            permission="category-manager"
            path="/category-manager"
            label="CATEGORY_MANAGER"
            imgSrc={Category}
          /> 
          <SidebarNavItem
            permission="sub-category-manager"
            path="/sub-category-manager"
            label="SUB_CATEGORY_MANAGER"
            imgSrc={subCategory}
          />
          <SidebarNavItem
            permission="customer-manager"
            path="/customer-manager"
            label="CUSTOMER_MANAGER"
            imgSrc={customer}
          />
          <SidebarNavItem
            permission="supplier-manager"
            path="/supplier-manager"
            label="SUPPLIER_MANAGER"
            imgSrc={supplier}
          />
          {/* <SidebarNavItem
            permission="product-manager"
            path="/product-manager"
            label="PRODUCT_MANAGER"
            imgSrc={Product}
          /> */}
          <SidebarNavItem
            permission="email_manager"
            path="/email-manager"
            label="EMAIL_MANAGER"
            imgSrc={emailManager}
          />
          <SidebarNavItem
            permission="notification_manager"
            path="/notification_manager"
            label="NOTIFICATION_MANAGER"
            imgSrc={notificationManager}
          />
          <SidebarNavItem
            permission="static_page_management"
            path="/static-content"
            label="NAV_STATIC_CONTENTS"
            imgSrc={manageStaticContents}
          />
          <SidebarNavItem
            permission="FAQ"
            path="/faqs"
            label="NAV_FAQS"
            imgSrc={faqs}
          />
          <SidebarNavItem
            permission="settings"
            path="/setting"
            label="SETTINGS"
            imgSrc={globalSettings}
          />
          <Link
            onClick={handleLogout}
            className='flex items-center px-4 lg:px-7 py-4 hover:bg-sideBarNavActiveColor hover:text-gradientTo'
          >
            <span className='mr-2'>
              <img
                src={Logout}
                className='max-w-[18px]'
                title={t('NAV_LOGOUT')}
                alt='logout'
              />
            </span>
            {t('NAV_LOGOUT')}
          </Link>
        </nav>
      </div>
    </div>
  )
}

export default Sidebar



