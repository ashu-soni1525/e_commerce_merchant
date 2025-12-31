// import React, { useContext } from "react";
// import { Link, NavLink } from "react-router-dom";
// import AuthContext from "../../context/AuthContext";
// import Dashboard from "../../assets/images/sidebar_icon1.svg";
// import SubAdmin from "../../assets/images/subadmin.png";
// import UserManager from "../../assets/images/user-manager.svg";
// import Product from "../../assets/images/product.png";
// import { useEffect } from "react";

// import Category from "../../assets/images/category.png";
// import subCategory from "../../assets/images/subcategory.png";
// import customer from "../../assets/images/customer.png";
// import Earning from "../../assets/images/earning_manager.png";
// import notificationManager from "../../assets/images/Notification-manager.svg";
// import manageStaticContents from "../../assets/images/manage-static-contents.svg";
// import subscriptionManager from "../../assets/images/reward-withdrawal-request.svg";
// import bannerManager from "../../assets/images/report-manager.svg";
// import globalSettings from "../../assets/images/global-settings.svg";
// import faqs from "../../assets/images/faqs.svg";
// import emailManager from "../../assets/images/email-manager.svg";
// import transactionManager from "../../assets/images/transaction-manager.svg";
// import Logout from "../../assets/images/logout.svg";
// import { useTranslation } from "react-i18next";
// import Swal from "sweetalert2";
// import { IoDiamondOutline } from "react-icons/io5";
// import Attribute from "pages/attribute_manager/Attribute";




// import helpers from "utils/helpers";
// import AnimatedComponent from "components/reusable/AnimatedComponent";
// import { TbActivityHeartbeat } from "react-icons/tb";

// const classNames = require("classnames");
// // const closeSidebarOnMobile = () => {
// //   if (window.innerWidth < 1024) {  
// //     sidebarStatus === "open" && user.updateSidebarStatus("close");
// //   }
// // };

// const Sidebar = () => {
//   const { t } = useTranslation();
//   const { logoutUser, user, sidebarStatus, updatePageName, updateSidebarStatus } = useContext(AuthContext);
//   useEffect(() => {
//     if (window.innerWidth >= 1024) {
//       updateSidebarStatus("open");     // Laptop → open
//     } else {
//       updateSidebarStatus("close");    // Phone → closed
//     }
//   }, []);

//   const generateNavLink = (to, label, icon) => (

//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         classNames("flex items-center px-4 lg:px-7  py-4  text-white", {
//           "bg-sideBarNavActiveColor": isActive,
//           "text-white": isActive,
//           // active: isActive,
//         })
//       }
//       // onClick={() => updatePageName(t(label))}
//       onClick={() => {
//         updatePageName(t(label));

//         if (window.innerWidth < 1024) {
//           updateSidebarStatus("close");
//         }
//       }}
//     >

//       {icon && <span className="mr-2">{icon}</span>}
//       {TbActivityHeartbeat}
//       {t(label)}
//     </NavLink>
//   );


//   const handleLogout = () => {
//     Swal.fire({
//       html: "<b>Are you sure you want to logout?</b>",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes",
//       cancelButtonText: "No",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         logoutUser();
//       }
//     });
//   };

//   const checkSidebarPermission = (arg) => {
//     if (!user) {
//       return false;
//     }
//     const localPermissions = [...user?.permission];

//     if (user?.permission?.length === 0) {
//       return true;
//     }
//     const perIndex = localPermissions?.findIndex((item) => item?.manager === arg);
//     if (perIndex < 0) {
//       return false;
//     }
//     return !!(localPermissions?.[perIndex]?.view);
//   };

//   const andOperator = (condition, text) => {
//     return condition && text;
//   };

//   const SidebarNavItem = ({ permission, path, label, imgSrc, icon }) => {
//     const navLink = generateNavLink(path, label, helpers.orOperator(icon, <img src={imgSrc} className="max-w-[18px]" title={t(label)} alt="" />));

//     if (permission) {
//       return andOperator(checkSidebarPermission(permission), navLink);
//     }

//     return navLink;
//   };
//   return (
//     <div
//       className={`sidebar z-10 bg-sideBarNavColor w-[220px] xl:w-[280px] fixed h-full overflow-y-auto
//     ${window.innerWidth >= 1024 ? "block" : sidebarStatus === "open" ? "block" : "sidebarHide"}`}
//     >

//       <div className="">
//         <Link to="/dashboard" onClick={() => updatePageName("Dashboard")} className={` w-full text-center flex justify-center ${sidebarStatus === "open" ? "showToggle" : ""}`}>
//           <img src={"https://plus.unsplash.com/premium_photo-1666739387925-5841368970a7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZWNvbW1lcmNlJTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D"} className="inline w-[50px] h-[50px] rounded-full" alt="dashboard_logo" />
//         </Link>
//         <div className="profile text-center text-white">
//           <small className="block text-sm">Welcome</small>
//           <strong className="block text-lg overflow-hidden text-ellipsis px-2 whitespace-nowrap ">{user?.ownerName}</strong>
//         </div>
//         <AnimatedComponent>
// <nav className="flex flex-col flex-1 pt-4 pb-5 text-xs overflow-y-auto">
//             <SidebarNavItem path="/dashboard" label="NAV_DASHBOARD" imgSrc={Dashboard} />
//             {/* <SidebarNavItem permission="subAdmin-manager" path="/sub-admin-manager" label="SUB_ADMIN_MANAGERS" imgSrc={SubAdmin} /> */}
//             {/* <SidebarNavItem permission="category-manager" path="/category-manager" label="CATEGORY_MANAGER" imgSrc={Category} /> */}
//             {/* <SidebarNavItem permission="brand-manager" path="/brand-manager" label="Brand Manager" imgSrc={Category} /> */}
//             {/* <SidebarNavItem permission="attribute-manager" path="/attribute-manager" label="Attribute Manager" imgSrc={Category} /> */}
//             {/* <SidebarNavItem permission="merchant-manager" path="/merchant-manager" label="Merchant Manager" imgSrc={UserManager} /> */}
//             <SidebarNavItem permission="product-manager" path="/product-manager" label="Product Manager" imgSrc={Product} />
//             <SidebarNavItem permission="product-Variant" path="/product/variants" label="Product Variant" imgSrc={Product} />
//             <SidebarNavItem permission="warehouse" path="/warehouses" label="Warehouse" imgSrc={Product} />
//             {/* <SidebarNavItem permission="warehouse" path="/warehouses" label="Warehouse" imgSrc={Product} /> */}
//             <SidebarNavItem permission="inventory-manager" path="/inventories" label="INVENTORY_MANAGER" imgSrc={SubAdmin} />
//             <SidebarNavItem permission="wallet-manager" path="/wallet-manager" label="Wallet Manager" imgSrc={SubAdmin} />








//             {/* <SidebarNavItem permission="sub-category-manager" path="/sub-category-manager" label="SUB_CATEGORY_MANAGER" imgSrc={subCategory} /> */}
//             {/* <SidebarNavItem permission="food-type-manager" path="/food-type-manager" label="FOOD_TYPE_MANAGER" imgSrc={Category} / */}

//             {/* <SidebarNavItem permission="restaurent-manager" path="/restaurent-manager" label="RESTAURENT_MANAGER" imgSrc={subCategory} /> */}
//             {/* <SidebarNavItem permission="deliveryman-manager" path="/deliveryman-manager" label="DELIVERYMAN_MANAGER" imgSrc={subCategory} /> */}
//             <SidebarNavItem permission="order-manager" path="/order-manager" label="ORDER_MANAGER" imgSrc={subCategory} />
//             <SidebarNavItem permission="refund-manager" path="/refund-manager" label="REFUND_MANAGER" imgSrc={subCategory} />


//             <SidebarNavItem permission="support-manager" path="/support-manager" label="SUPPORT_MANAGER" imgSrc={subCategory} />

//             {/* <SidebarNavItem permission="country-manager" path="/country-manager" label="COUNTRY_MANAGER" imgSrc={subCategory} /> */}
//             {/* <SidebarNavItem permission="city-manager" path="/city-manager" label="CITY_MANAGER" imgSrc={subCategory} /> */}
//             {/* <SidebarNavItem permission="customer-manager" path="/customer-manager" label="CUSTOMER_MANAGER" imgSrc={customer} /> */}
//             {/* <SidebarNavItem permission="earning-manager" path="/earning-manager" label="EARNING_MANAGER" imgSrc={Earning} /> */}
//             {/* <SidebarNavItem permission="email-manager" path="/email-manager" label="EMAIL_MANAGER" imgSrc={emailManager} /> */}
//             {/* <SidebarNavItem permission="transaction-manager" path="/transaction-manager" label="TRANSACTION_MANAGER" imgSrc={transactionManager} /> */}
//             <SidebarNavItem permission="notification-manager" path="/notification-manager" label="NOTIFICATION_MANAGER" imgSrc={notificationManager} />
//             {/* <SidebarNavItem permission="static-page-manager" path="/static-content" label="NAV_STATIC_CONTENTS" imgSrc={manageStaticContents} /> */}
//             {/* <SidebarNavItem permission="subscription-manager" path="/subscription-manager" label="SUBSCRIPTION_MANAGER" imgSrc={subscriptionManager} /> */}
//             {/* <SidebarNavItem permission="banner-manager" path="/banner-manager" label="BANNER_MANAGER" imgSrc={bannerManager} /> */}
//             {/* <SidebarNavItem permission="language-manager" path="/language-manager" label="LANGUAGE_MANAGER" imgSrc={bannerManager} /> */}
//             {/* <SidebarNavItem permission="media-manager" path="/media-manager" label="MEDIA_MANAGER" imgSrc={bannerManager} /> */}
//             {/* <SidebarNavItem permission="genre-manager" path="/genre-manager" label="GENRE_MANAGER" imgSrc={bannerManager} /> */}
//             {/* <SidebarNavItem permission="FAQ" path="/faqs" label="NAV_FAQS" imgSrc={faqs} /> */}
//             {/* <SidebarNavItem permission="settings" path="/setting" label="SETTINGS" imgSrc={globalSettings} /> */}
//            <div>
//              <Link onClick={handleLogout} className="flex items-center px-4 lg:px-7 py-4 mt-auto  text-white">
//               <span className="mr-2">
//                 <img src={Logout} className="max-w-[18px] " title={t("NAV_LOGOUT")} alt="logout" />
//               </span>
//               {t("NAV_LOGOUT")}
//             </Link>
//            </div>
//           </nav>
//         </AnimatedComponent>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
import React, { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import AuthContext from "../../context/AuthContext";

// React Icons
import {
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineArchive,
  HiOutlineCreditCard,
  HiOutlineReceiptRefund,
  HiOutlineBell,
  HiOutlineSupport,
  HiOutlineLogout,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineUser,
  HiOutlineViewGrid,
  HiOutlineCollection,
  HiOutlineOfficeBuilding,
  HiOutlineCog,
  HiOutlineQuestionMarkCircle,
  HiOutlineInbox,
  HiOutlineCash,
  HiOutlineCurrencyDollar,
  HiOutlineChatAlt2,
  HiOutlineDocument,
  HiOutlineDatabase,
  HiOutlineSun,
  HiOutlineMoon,
} from "react-icons/hi";
import {
  FiPackage,
  FiLayers,
  FiBox,
  FiMessageSquare,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  MdOutlineDashboard,
  MdOutlineInventory,
  MdOutlineWarehouse,
  MdOutlineSettings,
} from "react-icons/md";

const classNames = require("classnames");

const Sidebar = () => {
  const { t } = useTranslation();
  const { logoutUser, user, sidebarStatus, updatePageName, updateSidebarStatus } = useContext(AuthContext);
  
  const [isCollapsed, setIsCollapsed] = useState(sidebarStatus === "close");
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains('dark'));

  const iconComponents = {
    dashboard: MdOutlineDashboard,
    product: HiOutlineShoppingBag,
    category: HiOutlineViewGrid,
    subcategory: HiOutlineCollection,
    inventory: MdOutlineInventory,
    warehouse: MdOutlineWarehouse,
    order: FiPackage,
    refund: HiOutlineReceiptRefund,
    wallet: HiOutlineCreditCard,
    support: HiOutlineSupport,
    notification: HiOutlineBell,
    variant: FiLayers,
    setting: MdOutlineSettings,
    faq: HiOutlineQuestionMarkCircle,
    user: HiOutlineUser,
    transaction: HiOutlineCurrencyDollar,
    subscription: FiBox,
    media: HiOutlineDatabase,
    logout: HiOutlineLogout,
    inbox: HiOutlineInbox,
    cash: HiOutlineCash,
    chat: HiOutlineChatAlt2,
    document: HiOutlineDocument,
  };

  useEffect(() => {
    // Sync with AuthContext sidebarStatus
    setIsCollapsed(sidebarStatus === "close");
    
    // Listen for dark mode changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setDarkMode(document.documentElement.classList.contains('dark'));
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, [sidebarStatus]);

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    updateSidebarStatus(newState ? "close" : "open");
  };

  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const generateNavLink = (to, label, iconName, description = "") => {
    const IconComponent = iconComponents[iconName] || HiOutlineHome;
    
    return (
      <NavLink
        to={to}
        className={({ isActive }) =>
          classNames(
            "flex items-center rounded-xl mx-2 px-4 py-3 text-sm transition-all duration-300 group relative overflow-hidden",
            {
              "bg-btnBg text-white shadow-lg": isActive,
              "text-[var(--gray-400)] hover:text-white hover:bg-[var(--sideBarNavActiveColor)]": !isActive,
              "justify-center px-3": isCollapsed,
              "border-l-4 border-[var(--gradpurple)]": isActive && !isCollapsed,
            }
          )
        }
        onClick={() => {
          updatePageName(t(label));
          if (window.innerWidth < 1024) {
            updateSidebarStatus("close");
            setIsCollapsed(true);
          }
        }}
      >
        <div className="absolute inset-0 bg-btnBg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <IconComponent 
          className={classNames(
            "flex-shrink-0 text-white transition-all duration-300 relative z-10",
            isCollapsed ? "text-xl" : "text-lg mr-3"
          )}
        />
        
        {!isCollapsed && (
          <div className="flex-1 min-w-0 relative text-white z-10">
            <span className="font-medium block">{t(label)}</span>
            {description && (
              <span className="text-xs opacity-80 mt-0.5 block">
                {description}
              </span>
            )}
          </div>
        )}
        
        {!isCollapsed && (
          <div className="relative z-10">
            <HiOutlineChevronRight className="text-current text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
          </div>
        )}
      </NavLink>
    );
  };

  const handleLogout = () => {
    Swal.fire({
      html: "<b>Are you sure you want to logout?</b>",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "var(--gradientFrom)",
      cancelButtonColor: "var(--sideBarNavActiveColor)",
      confirmButtonText: "Yes, logout",
      cancelButtonText: "Cancel",
      background: "var(--bg)",
      customClass: {
        popup: "rounded-2xl",
        confirmButton: "px-6 py-2 rounded-lg",
        cancelButton: "px-6 py-2 rounded-lg",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        logoutUser();
      }
    });
  };

  const checkSidebarPermission = (arg) => {
    if (!user) return false;
    const localPermissions = [...user?.permission];
    
    if (user?.permission?.length === 0) return true;
    const perIndex = localPermissions?.findIndex((item) => item?.manager === arg);
    return perIndex >= 0 ? !!localPermissions?.[perIndex]?.view : false;
  };

  const SidebarNavItem = ({ permission, path, label, iconName, description }) => {
    const navLink = generateNavLink(path, label, iconName, description);

    if (permission) {
      return checkSidebarPermission(permission) && navLink;
    }
    return navLink;
  };

  return (
    <>
      {window.innerWidth < 1024 && sidebarStatus === "open" && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => {
            updateSidebarStatus("close");
            setIsCollapsed(true);
          }}
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? "88px" : "280px",
          x: window.innerWidth < 1024 && sidebarStatus === "close" ? "-100%" : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={classNames(
          "fixed top-0 left-0 h-screen z-50  shadow-2xl",
          "flex flex-col overflow-hidden transition-all duration-300",
          "bg-[var(--sideBarNavColor)] border-r border-[var(--sideBarNavActiveColor)]"
        )}
        style={{
          background: `linear-gradient(180deg, var(--sideBarNavColor) 0%, ${darkMode ? '#0f172a' : '#1f2937'} 100%)`,
        }}
      >
        <div className="p-6 border-b border-[var(--sideBarNavActiveColor)]">
          <div className="flex items-center justify-between">
            <AnimatePresence mode="wait">
              {!isCollapsed ? (
                <motion.div
                  key="expanded-logo"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-3"
                >
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-[var(--gradientFrom)] to-[var(--gradientTo)] rounded-2xl flex items-center justify-center shadow-lg">
                      <HiOutlineShoppingBag className="text-white text-2xl" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[var(--gradientFrom)] to-[var(--gradientTo)] rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">Pro</span>
                    </div>
                  </div>
                  <div>
                    <h1 className="font-bold text-white text-lg tracking-tight">E-Commerce</h1>
                    <p className="text-xs text-gray-300">Admin Dashboard</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="collapsed-logo"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative mx-auto"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[var(--gradientFrom)] to-[var(--gradientTo)] rounded-2xl flex items-center justify-center shadow-lg">
                    <HiOutlineShoppingBag className="text-white text-2xl" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-xl bg-[var(--sideBarNavActiveColor)] text-white hover:bg-[var(--gradientFrom)]/20 hover:text-[var(--gradpurple)] transition-all duration-300 shadow-md"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? (
                <HiOutlineChevronRight className="text-lg" />
              ) : (
                <HiOutlineChevronLeft className="text-lg" />
              )}
            </button>
          </div>
        </div>

       

        <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          <nav className="space-y-2 px-3">
            {!isCollapsed && (
              <div className="px-3 mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Navigation
                </span>
              </div>
            )}
            
            <SidebarNavItem 
              path="/dashboard" 
              label="NAV_DASHBOARD" 
              iconName="dashboard"
            />
            
            {!isCollapsed && (
              <div className="px-3 mt-6 mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Products
                </span>
              </div>
            )}
            
            <SidebarNavItem 
              permission="product-manager"
              path="/product-manager" 
              label="Product Manager" 
              iconName="product"
            />
            
            <SidebarNavItem 
              permission="product-Variant"
              path="/product/variants" 
              label="Product Variant" 
              iconName="variant"
            />
            
            <SidebarNavItem 
              permission="warehouse"
              path="/warehouses" 
              label="Warehouse" 
              iconName="warehouse"
            />
            
            <SidebarNavItem 
              permission="inventory-manager"
              path="/inventories" 
              label="INVENTORY_MANAGER" 
              iconName="inventory"
            />
            
            {!isCollapsed && (
              <div className="px-3 mt-6 mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Orders & Payments
                </span>
              </div>
            )}
            
            <SidebarNavItem 
              permission="order-manager"
              path="/order-manager" 
              label="ORDER_MANAGER" 
              iconName="order"
            />
            
            <SidebarNavItem 
              permission="refund-manager"
              path="/refund-manager" 
              label="REFUND_MANAGER" 
              iconName="refund"
            />
            
            <SidebarNavItem 
              permission="wallet-manager"
              path="/wallet-manager" 
              label="Wallet Manager" 
              iconName="wallet"
            />
            
            {!isCollapsed && (
              <div className="px-3 mt-6 mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Support
                </span>
              </div>
            )}
            
            <SidebarNavItem 
              permission="support-manager"
              path="/support-manager" 
              label="SUPPORT_MANAGER" 
              iconName="support"
            />
            
            <SidebarNavItem 
              permission="notification-manager"
              path="/notification-manager" 
              label="NOTIFICATION_MANAGER" 
              iconName="notification"
            />
          </nav>
        </div>

        <div className="p-4 border-t border-[var(--sideBarNavActiveColor)] space-y-3">
          {/* <button
            onClick={toggleDarkMode}
            className={classNames(
              "flex items-center w-full rounded-xl px-4 py-3 text-sm font-medium",
              "bg-[var(--sideBarNavActiveColor)] text-gray-300",
              "hover:bg-[var(--gradientFrom)]/20 hover:text-white",
              "transition-all duration-300 group",
              isCollapsed ? "justify-center px-3" : ""
            )}
          >
            {darkMode ? (
              <HiOutlineSun className={classNames(
                "flex-shrink-0",
                isCollapsed ? "text-xl" : "text-lg mr-3"
              )} />
            ) : (
              <HiOutlineMoon className={classNames(
                "flex-shrink-0",
                isCollapsed ? "text-xl" : "text-lg mr-3"
              )} />
            )}
            {!isCollapsed && (darkMode ? "Light Mode" : "Dark Mode")}
          </button> */}

          <button
            onClick={handleLogout}
            className={classNames(
              "flex items-center w-full rounded-xl px-4 py-3 text-sm font-medium",
              "bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-400",
              "hover:from-red-500/30 hover:to-red-600/30 hover:text-white",
              "border border-red-500/20",
              "transition-all duration-300 group",
              isCollapsed ? "justify-center px-3" : ""
            )}
          >
            <HiOutlineLogout className={classNames(
              "flex-shrink-0",
              isCollapsed ? "text-xl" : "text-lg mr-3"
            )} />
            {!isCollapsed && "Logout"}
          </button>
        </div>
      </motion.aside>

      {window.innerWidth < 1024 && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleSidebar}
          className="fixedb hidden bottom-6 left-6 z-40 lg:hidden p-4 bg-gradient-to-r from-[var(--gradientFrom)] to-[var(--gradientTo)] text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
        >
          {sidebarStatus === "open" ? (
            <FiX className="text-xl" />
          ) : (
            <FiMenu className="text-xl" />
          )}
        </motion.button>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--gradpurple);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--gradientFrom);
        }
      `}</style>
    </>
  );
};

export default Sidebar;