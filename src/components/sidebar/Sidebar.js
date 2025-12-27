import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import Dashboard from "../../assets/images/sidebar_icon1.svg";
import SubAdmin from "../../assets/images/subadmin.png";
import UserManager from "../../assets/images/user-manager.svg";
import Product from "../../assets/images/product.png";
import { useEffect } from "react";

import Category from "../../assets/images/category.png";
import subCategory from "../../assets/images/subcategory.png";
import customer from "../../assets/images/customer.png";
import Earning from "../../assets/images/earning_manager.png";
import notificationManager from "../../assets/images/Notification-manager.svg";
import manageStaticContents from "../../assets/images/manage-static-contents.svg";
import subscriptionManager from "../../assets/images/reward-withdrawal-request.svg";
import bannerManager from "../../assets/images/report-manager.svg";
import globalSettings from "../../assets/images/global-settings.svg";
import faqs from "../../assets/images/faqs.svg";
import emailManager from "../../assets/images/email-manager.svg";
import transactionManager from "../../assets/images/transaction-manager.svg";
import Logout from "../../assets/images/logout.svg";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { IoDiamondOutline } from "react-icons/io5";
import Attribute from "pages/attribute_manager/Attribute";




import helpers from "utils/helpers";
import AnimatedComponent from "components/reusable/AnimatedComponent";
import { TbActivityHeartbeat } from "react-icons/tb";

const classNames = require("classnames");
// const closeSidebarOnMobile = () => {
//   if (window.innerWidth < 1024) {  
//     sidebarStatus === "open" && user.updateSidebarStatus("close");
//   }
// };

const Sidebar = () => {
  const { t } = useTranslation();
  const { logoutUser, user, sidebarStatus, updatePageName, updateSidebarStatus } = useContext(AuthContext);
  useEffect(() => {
    if (window.innerWidth >= 1024) {
      updateSidebarStatus("open");     // Laptop → open
    } else {
      updateSidebarStatus("close");    // Phone → closed
    }
  }, []);

  const generateNavLink = (to, label, icon) => (

    <NavLink
      to={to}
      className={({ isActive }) =>
        classNames("flex items-center px-4 lg:px-7  py-4  text-white", {
          "bg-sideBarNavActiveColor": isActive,
          "text-white": isActive,
          // active: isActive,
        })
      }
      // onClick={() => updatePageName(t(label))}
      onClick={() => {
        updatePageName(t(label));

        if (window.innerWidth < 1024) {
          updateSidebarStatus("close");
        }
      }}
    >

      {icon && <span className="mr-2">{icon}</span>}
      {TbActivityHeartbeat}
      {t(label)}
    </NavLink>
  );


  const handleLogout = () => {
    Swal.fire({
      html: "<b>Are you sure you want to logout?</b>",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        logoutUser();
      }
    });
  };

  const checkSidebarPermission = (arg) => {
    if (!user) {
      return false;
    }
    const localPermissions = [...user?.permission];

    if (user?.permission?.length === 0) {
      return true;
    }
    const perIndex = localPermissions?.findIndex((item) => item?.manager === arg);
    if (perIndex < 0) {
      return false;
    }
    return !!(localPermissions?.[perIndex]?.view);
  };

  const andOperator = (condition, text) => {
    return condition && text;
  };

  const SidebarNavItem = ({ permission, path, label, imgSrc, icon }) => {
    const navLink = generateNavLink(path, label, helpers.orOperator(icon, <img src={imgSrc} className="max-w-[18px]" title={t(label)} alt="" />));

    if (permission) {
      return andOperator(checkSidebarPermission(permission), navLink);
    }

    return navLink;
  };
  return (
    <div
      className={`sidebar z-10 bg-sideBarNavColor w-[220px] xl:w-[280px] fixed h-full overflow-y-auto
    ${window.innerWidth >= 1024 ? "block" : sidebarStatus === "open" ? "block" : "sidebarHide"}`}
    >

      <div className="">
        <Link to="/dashboard" onClick={() => updatePageName("Dashboard")} className={` w-full text-center flex justify-center ${sidebarStatus === "open" ? "showToggle" : ""}`}>
          <img src={"https://plus.unsplash.com/premium_photo-1666739387925-5841368970a7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZWNvbW1lcmNlJTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D"} className="inline w-[50px] h-[50px] rounded-full" alt="dashboard_logo" />
        </Link>
        <div className="profile text-center text-white">
          <small className="block text-sm">Welcome</small>
          <strong className="block text-lg overflow-hidden text-ellipsis px-2 whitespace-nowrap ">{user?.ownerName}</strong>
        </div>
        <AnimatedComponent>
          <nav className="pt-4 pb-5 flex flex-col justify-center font-normal text-xs overflow-y-auto">
            <SidebarNavItem path="/dashboard" label="NAV_DASHBOARD" imgSrc={Dashboard} />
            {/* <SidebarNavItem permission="subAdmin-manager" path="/sub-admin-manager" label="SUB_ADMIN_MANAGERS" imgSrc={SubAdmin} /> */}
            {/* <SidebarNavItem permission="category-manager" path="/category-manager" label="CATEGORY_MANAGER" imgSrc={Category} /> */}
            {/* <SidebarNavItem permission="brand-manager" path="/brand-manager" label="Brand Manager" imgSrc={Category} /> */}
            {/* <SidebarNavItem permission="attribute-manager" path="/attribute-manager" label="Attribute Manager" imgSrc={Category} /> */}
            {/* <SidebarNavItem permission="merchant-manager" path="/merchant-manager" label="Merchant Manager" imgSrc={UserManager} /> */}
            <SidebarNavItem permission="product-manager" path="/product-manager" label="Product Manager" imgSrc={Product} />
            <SidebarNavItem permission="product-Variant" path="/product/variants" label="Product Variant" imgSrc={Product} />
            <SidebarNavItem permission="warehouse" path="/warehouses" label="Warehouse" imgSrc={Product} />
            {/* <SidebarNavItem permission="warehouse" path="/warehouses" label="Warehouse" imgSrc={Product} /> */}
            <SidebarNavItem permission="inventory-manager" path="/inventories" label="INVENTORY_MANAGER" imgSrc={SubAdmin} />
            <SidebarNavItem permission="wallet-manager" path="/wallet-manager" label="Wallet Manager" imgSrc={SubAdmin} />








            {/* <SidebarNavItem permission="sub-category-manager" path="/sub-category-manager" label="SUB_CATEGORY_MANAGER" imgSrc={subCategory} /> */}
            {/* <SidebarNavItem permission="food-type-manager" path="/food-type-manager" label="FOOD_TYPE_MANAGER" imgSrc={Category} / */}

            {/* <SidebarNavItem permission="restaurent-manager" path="/restaurent-manager" label="RESTAURENT_MANAGER" imgSrc={subCategory} /> */}
            {/* <SidebarNavItem permission="deliveryman-manager" path="/deliveryman-manager" label="DELIVERYMAN_MANAGER" imgSrc={subCategory} /> */}
            <SidebarNavItem permission="order-manager" path="/order-manager" label="ORDER_MANAGER" imgSrc={subCategory} />
            <SidebarNavItem permission="refund-manager" path="/refund-manager" label="REFUND_MANAGER" imgSrc={subCategory} />


            <SidebarNavItem permission="support-manager" path="/support-manager" label="SUPPORT_MANAGER" imgSrc={subCategory} />

            {/* <SidebarNavItem permission="country-manager" path="/country-manager" label="COUNTRY_MANAGER" imgSrc={subCategory} /> */}
            {/* <SidebarNavItem permission="city-manager" path="/city-manager" label="CITY_MANAGER" imgSrc={subCategory} /> */}
            {/* <SidebarNavItem permission="customer-manager" path="/customer-manager" label="CUSTOMER_MANAGER" imgSrc={customer} /> */}
            {/* <SidebarNavItem permission="earning-manager" path="/earning-manager" label="EARNING_MANAGER" imgSrc={Earning} /> */}
            {/* <SidebarNavItem permission="email-manager" path="/email-manager" label="EMAIL_MANAGER" imgSrc={emailManager} /> */}
            {/* <SidebarNavItem permission="transaction-manager" path="/transaction-manager" label="TRANSACTION_MANAGER" imgSrc={transactionManager} /> */}
            {/* <SidebarNavItem permission="notification-manager" path="/notification-manager" label="NOTIFICATION_MANAGER" imgSrc={notificationManager} /> */}
            {/* <SidebarNavItem permission="static-page-manager" path="/static-content" label="NAV_STATIC_CONTENTS" imgSrc={manageStaticContents} /> */}
            {/* <SidebarNavItem permission="subscription-manager" path="/subscription-manager" label="SUBSCRIPTION_MANAGER" imgSrc={subscriptionManager} /> */}
            {/* <SidebarNavItem permission="banner-manager" path="/banner-manager" label="BANNER_MANAGER" imgSrc={bannerManager} /> */}
            {/* <SidebarNavItem permission="language-manager" path="/language-manager" label="LANGUAGE_MANAGER" imgSrc={bannerManager} /> */}
            {/* <SidebarNavItem permission="media-manager" path="/media-manager" label="MEDIA_MANAGER" imgSrc={bannerManager} /> */}
            {/* <SidebarNavItem permission="genre-manager" path="/genre-manager" label="GENRE_MANAGER" imgSrc={bannerManager} /> */}
            {/* <SidebarNavItem permission="FAQ" path="/faqs" label="NAV_FAQS" imgSrc={faqs} /> */}
            {/* <SidebarNavItem permission="settings" path="/setting" label="SETTINGS" imgSrc={globalSettings} /> */}
            <Link onClick={handleLogout} className="flex items-center px-4 lg:px-7 py-4  text-white">
              <span className="mr-2">
                <img src={Logout} className="max-w-[18px] " title={t("NAV_LOGOUT")} alt="logout" />
              </span>
              {t("NAV_LOGOUT")}
            </Link>
          </nav>
        </AnimatedComponent>
      </div>
    </div>
  );
};

export default Sidebar;
