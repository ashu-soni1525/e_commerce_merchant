import React, { lazy } from "react";
import SharedLayout from "utils/SharedLayout";
import { useTranslation } from "react-i18next";
import AuthorizationRoute from "utils/AuthorizationRoute";
import OrderTable from "pages/order-manager/OrdersTable";
import Orders from "pages/order-manager/Orders";
import ViewOrders from "pages/order-manager/ViewOrders";
import MerchantWalletManager from "pages/wallet_manager/MerchantWalletManager";


const Home = lazy(() => import('pages/Home'))
const SubAdmin = lazy(() => import("pages/sub_admin/SubAdmin"));
const SubAdd = lazy(() => import("pages/sub_admin/SubAdd"));
const StaticContent = lazy(() => import("pages/static_Contents/StaticContent"));
const AddStaticContent = lazy(() => import("pages/static_Contents/AddStaticContent"));
const EditStaticContent = lazy(() => import("pages/static_Contents/EditStaticContent"));
const StaticContentView = lazy(() => import("pages/static_Contents/StaticContentView"));
const NotificationManager = lazy(() => import("pages/notification_manager/NotificationManager"));
const Profile = lazy(() => import("pages/profile/Profile"));
const ChangePassword = lazy(() => import("pages/auth/ChangePassword"));
const Sidebar = lazy(() => import("components/sidebar/Sidebar"));
const BellNotifications = lazy(() => import("pages/notification_manager/BellNotifications"));
const Faq = lazy(() => import("pages/faqs/FAQ"));
const EmailTemplate = lazy(() => import("pages/email_template_manager/EmailTemplate"));
const AddEditEmail = lazy(() => import("pages/email_template_manager/AddEditEmail"));
const Settings = lazy(() => import("pages/settings/Settings"));
const Login = lazy(() => import("pages/Login"));
const NotificationAdd = lazy(() => import("pages/notification_manager/NotificationAdd"));
const Category = lazy(() => import("pages/category_manager/Category"));
const SubCategory = lazy(() => import("pages/sub_category_manager/SubCategory"));
const Customer = lazy(() => import("pages/customer_manager/Customer"));
const ViewCustomer = lazy(() => import("pages/customer_manager/ViewCustomer"));
const Product = lazy(() => import("pages/product_manager/Product"));
const Earning = lazy(() => import("pages/earning_manager/Earning"));
const SubscriptionManager = lazy(() => import("pages/subscription/Subscription_manager"));
const SubscriptionAdd = lazy(() => import("pages/subscription/SubscriptionAdd"));
const Banner = lazy(() => import("pages/banner_manager/Banner"));
const Transaction = lazy(() => import("pages/transection_manager/Transaction"));
const Country = lazy(() => import("pages/country_manager/Country"));
const City = lazy(() => import("pages/city_manager/City"));
const Language = lazy(() => import("pages/language_manager/Language"));
const Media = lazy(() => import("pages/media-content-manager/Media"));
const Genre = lazy(() => import("pages/genre_manager/Genre"));
const Restaurent = lazy(() => import("pages/restaurent-manager/Restaurent"));
const ViewRestaurent = lazy(() => import("pages/restaurent-manager/ViewRestaurent"));
const DeliveryMan = lazy(() => import("pages/deliveryMan-manager/DeliveryMan"));
const ViewDeliveryMan = lazy(() => import("pages/deliveryMan-manager/ViewDeliveryMan"));
const Support = lazy(() => import("pages/support-manager/Support.jsx"));
const ViewSupport = lazy(() => import("pages/support-manager/ViewSupport"));
const FoodType = lazy(() => import("pages/food_type_manager/FoodType.js"));
const Brand = lazy(() => import("pages/brand_manager/Brand.js"));
const Attribute = lazy(() => import("pages/attribute_manager/Attribute.js"));
const Merchant = lazy(() => import("pages/merchant_manager/Merchant.js"));
const MerchanView = lazy(() => import("pages/merchant_manager/MerchantView.js"));
const ProductView = lazy(() => import("pages/product_manager/ProductView.js"));
const ProductAdd = lazy(() => import("pages/product_manager/productadd/ProductFormStepper"));
const ProductEdit = lazy(() => import("pages/product_manager/productedit/ProductFormStepper"));
const AddVariant = lazy(() => import("pages/product_manager/productadd/useablecomponents/AddVariant"));
const ProductVarient = lazy(() => import("pages/product-varient-manager/ProductVarient.js"));
const ProductVariantView = lazy(() => import("pages/product-varient-manager/ProductVariantView"));
const EditVariant = lazy(() => import("pages/product-varient-manager/EditVariant"));
const VariantDetailByProduct = lazy(() => import("pages/product_manager/VariantDetailByProduct"));
const Warehouse = lazy(() => import("pages/warehouse/Warehouse"));
const WarehouseAdd = lazy(() => import("pages/warehouse/WarehouseAdd"));
const WarehouseEdit = lazy(() => import("pages/warehouse/WarehouseEdit"));
const Inventory = lazy(() => import("pages/inventory-manager/Inventory"));
const OrderDetailsModal = lazy(() => import("pages/order-manager/components/OrderDetailsModal"));
const Refund = lazy(()=>import("pages/refund_manager/Refund.js"));;




const UseChange = ({ data }) => {
  const { t } = useTranslation();
  return t(data);
};

const AdminRoutes = {
  // All common routes
  path: "/",
  element: <SharedLayout type={<Sidebar />} />,
  children: [
    {
      path: "/dashboard",
      element: <Home />,
      name: <UseChange data="NAV_DASHBOARD" />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/sub-admin-manager",
      element: <SubAdmin />,
      name: <UseChange data="SUB_ADMIN_MANAGERS" />,
    },
    {
      path: "/sub-admin-manager/add",
      element: (
        <AuthorizationRoute>
          <SubAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUB_ADMIN_MANAGERS" />,
    },

    {
      path: "/sub-admin-manager/view",
      element: (
        <AuthorizationRoute>
          <SubAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUB_ADMIN_MANAGERS" />,
    },
    {
      path: "/sub-admin-manager/edit",
      element: (
        <AuthorizationRoute>
          <SubAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUB_ADMIN_MANAGERS" />,
    },
    {
      path: "/category-manager",
      element: (
        <AuthorizationRoute>
          <Category />
        </AuthorizationRoute>
      ),
      name: <UseChange data="CATEGORY_MANAGER" />,
    },
    {
      path: "/country-manager",
      element: (
        <AuthorizationRoute>
          <Country />
        </AuthorizationRoute>
      ),
      name: <UseChange data="COUNTRY_MANAGER" />,
    },
    {
      path: "/sub-category-manager",
      element: (
        <AuthorizationRoute>
          <SubCategory />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUB_CATEGORY_MANAGER" />,
    },
    {
      path: "/brand-manager",
      element: (
        <AuthorizationRoute>
          <Brand />
        </AuthorizationRoute>
      ),
      name: <UseChange data="BRAND_MANAGER" />,
    },
    {
      path: "/warehouses",
      element: (
        <AuthorizationRoute>
          <Warehouse />
        </AuthorizationRoute>
      ),
      name: <UseChange data="WAREHOUSE" />,
    },
    {
      path: "/inventories",
      element: (
        <AuthorizationRoute>
          <Inventory />
        </AuthorizationRoute>
      ),
      name: <UseChange data="INVENTORY" />,
    },
    {
      path: "/order/view/:id",
      element: (
        <AuthorizationRoute>
          <OrderDetailsModal />
        </AuthorizationRoute>
      ),
      name: <UseChange data="ORDERVIEW" />,
    },
    {
      path: "/attribute-manager",
      element: (
        <AuthorizationRoute>
          <Attribute />
        </AuthorizationRoute>
      ),
      name: <UseChange data="ATTRIBUTE_MANAGER" />,
    },
    {
      path: "/wallet-manager",
      element: (
        <AuthorizationRoute>
          <MerchantWalletManager />
        </AuthorizationRoute>
      ),
      name: <UseChange data="WALLET_MANAGER" />,
    },
    {
      path: "/merchant-manager",
      element: (
        <AuthorizationRoute>
          <Merchant />
        </AuthorizationRoute>
      ),
      name: <UseChange data="MERCHANT_MANAGER" />,
    },
    {
      path: "/merchant-view/:id",
      element: (
        <AuthorizationRoute>
          <MerchanView />
        </AuthorizationRoute>
      ),
      name: <UseChange data="MERCHANT_VIEW" />,
    },
    {
      path: "/product-view/:id",
      element: (
        <AuthorizationRoute>
          <ProductView />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_VIEW" />,
    },
    {
      path: "/product-add",
      element: (
        <AuthorizationRoute>
          <ProductAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_ADD" />,
    },
    {
      path: "/warehouse-add",
      element: (
        <AuthorizationRoute>
          <WarehouseAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_ADD" />,
    },
    {
      path: "/warehouse-edit/:id",
      element: (
        <AuthorizationRoute>
          <WarehouseEdit />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_ADD" />,
    },
    {
      path: "/product/edit/:id",
      element: (
        <AuthorizationRoute>
          <ProductEdit />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_ADD" />,
    },
    {
      path: "/product/add-variant/:id",
      element: (
        <AuthorizationRoute>
          <AddVariant />
        </AuthorizationRoute>
      ),
      name: <UseChange data="ADD_VARIENT" />,
    },
    {
      path: "/product/variants",
      element: (
        <AuthorizationRoute>
          <ProductVarient />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_VARIENT" />,
    },
    {
      path: "/product/variant-view/:id",
      element: (
        <AuthorizationRoute>
          <ProductVariantView />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_VARIENT" />,
    },
    {
      path: "/product/edit-variant/:id",
      element: (
        <AuthorizationRoute>
          <EditVariant />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_VARIENT" />,
    },
    {
      path: "/product/variants/:id",
      element: (
        <AuthorizationRoute>
          <VariantDetailByProduct />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_VARIENT" />,
    },
    {
      path: "/food-type-manager",
      element: (
        <AuthorizationRoute>
          <FoodType />
        </AuthorizationRoute>
      ),
      name: <UseChange data="FOOD_TYPE_MANAGER" />,
    },
    {
      path: "/restaurent-manager",
      element: (
        <AuthorizationRoute>
          <Restaurent />
        </AuthorizationRoute>
      ),
      name: <UseChange data="RESTAURENT_MANAGER" />,
    },
    {
      path: "/restaurent-manager/view",
      element: (
        <AuthorizationRoute>
          <ViewRestaurent />
        </AuthorizationRoute>
      ),
      name: <UseChange data="VIEW_RESTAURENT" />,
    },
    {
      path: "/deliveryman-manager",
      element: (
        <AuthorizationRoute>
          <DeliveryMan />
        </AuthorizationRoute>
      ),
      name: <UseChange data="DELIVERYMAN_MANAGER" />,
    },
    {
      path: "/deliveryman-manager/view",
      element: (
        <AuthorizationRoute>
          <ViewDeliveryMan />
        </AuthorizationRoute>
      ),
      name: <UseChange data="VIEW_ORDER" />,
    },
    {
      path: "/order-manager",
      element: (
        <AuthorizationRoute>
          <Orders />
        </AuthorizationRoute>
      ),
      name: <UseChange data="ORDER_MANAGER" />,
    },
        {
      path: "/refund-manager",
      element: (
        <AuthorizationRoute>
          <Refund />
        </AuthorizationRoute>
      ),
      name: <UseChange data="REFUND_MANGER" />,
    },
    {
      path: "/order-manager/view",
      element: (
        <AuthorizationRoute>
          <ViewOrders />
        </AuthorizationRoute>
      ),
      name: <UseChange data="VIEW_ORDER" />,
    },
    {
      path: "/support-manager",
      element: (
        <AuthorizationRoute>
          <Support />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUPPORT_MANAGER" />,
    },
    {
      path: "/support-manager/view",
      element: (
        <AuthorizationRoute>
          <ViewSupport />
        </AuthorizationRoute>
      ),
      name: <UseChange data="VIEW_SUPPORT" />,
    },

    {
      path: "/city-manager",
      element: (
        <AuthorizationRoute>
          <City />
        </AuthorizationRoute>
      ),
      name: <UseChange data="CITY_MANAGER" />,
    },
    {
      path: "/language-manager",
      element: (
        <AuthorizationRoute>
          <Language />
        </AuthorizationRoute>
      ),
      name: <UseChange data="LANGUAGE_MANAGER" />,
    },
    {
      path: "/media-manager",
      element: (
        <AuthorizationRoute>
          <Media />
        </AuthorizationRoute>
      ),
      name: <UseChange data="MEDIA_MANAGER" />,
    },
    {
      path: "/genre-manager",
      element: (
        <AuthorizationRoute>
          <Genre />
        </AuthorizationRoute>
      ),
      name: <UseChange data="MEDIA_MANAGER" />,
    },
    {
      path: "/customer-manager",
      element: (
        <AuthorizationRoute>
          <Customer />
        </AuthorizationRoute>
      ),
      name: <UseChange data="CUSTOMER_MANAGER" />,
    },
    {
      path: "/customer-manager/view",
      element: (
        <AuthorizationRoute>
          <ViewCustomer />
        </AuthorizationRoute>
      ),
      name: <UseChange data="VIEW_CUSTOMER" />,
    },
    {
      path: "/product-manager",
      element: (
        <AuthorizationRoute>
          <Product />
        </AuthorizationRoute>
      ),
      name: <UseChange data="PRODUCT_MANAGER" />,
    },
    {
      path: "/sub-admin-manager/edit",
      element: (
        <AuthorizationRoute>
          <SubAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUB_ADMIN_MANAGERS" />,
    },

    {
      path: "/email-manager",
      element: (
        <AuthorizationRoute>
          <EmailTemplate />
        </AuthorizationRoute>
      ),
      name: <UseChange data="EMAIL_MANAGER" />,
    },
    {
      path: "/email-manager/edit",
      element: (
        <AuthorizationRoute>
          <AddEditEmail />
        </AuthorizationRoute>
      ),
      name: <UseChange data="EMAIL_MANAGER" />,
    },

    {
      path: "/static-content",
      element: (
        <AuthorizationRoute>
          <StaticContent />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NAV_STATIC_CONTENTS" />,
    },
    {
      path: "/static-content/add",
      element: (
        <AuthorizationRoute>
          <AddStaticContent />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NAV_STATIC_CONTENTS" />,
    },
    {
      path: "/static-content/edit",
      element: (
        <AuthorizationRoute>
          <EditStaticContent />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NAV_STATIC_CONTENTS" />,
    },
    {
      path: "/static-content/view",
      element: (
        <AuthorizationRoute>
          <StaticContentView />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NAV_STATIC_CONTENTS" />,
    },

    {
      path: "/notification-manager",
      element: (
        <AuthorizationRoute>

          <NotificationManager />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NOTIFICATION_MANAGER" />,
    },

    {
      path: "/notification-manager/add",
      element: (
        <AuthorizationRoute>

          <NotificationAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="NOTIFICATION_MANAGER" />,
    },
    {
      path: "/faqs",
      element: (
        <AuthorizationRoute>
          <Faq />
        </AuthorizationRoute>
      ),
      name: <UseChange data="FAQS" />,
    },
    {
      path: "/setting",
      element: (
        <AuthorizationRoute>

          <Settings />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SETTINGS" />,
    },

    {
      path: "/profile",
      element: <Profile />,
      name: <UseChange data="NAV_EARNING_MANAGER" />,
    },
    {
      path: "/change-password",
      element: <ChangePassword />,
      name: <UseChange data="NAV_EARNING_MANAGER" />,
    },
    {
      path: "/notification-list",
      element: <BellNotifications />,
      name: <UseChange data="O_NOTIFICATION" />,
    },
    {
      path: "/earning-manager",
      element: (
        <AuthorizationRoute>
          <Earning />
        </AuthorizationRoute>
      ),
      name: <UseChange data="EARNING_MANAGER" />,
    },
    {
      path: "/subscription-manager",
      element: (
        <AuthorizationRoute>
          <SubscriptionManager />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/subscription-manager/add",
      element: (
        <AuthorizationRoute>
          <SubscriptionAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/subscription-manager/edit",
      element: (
        <AuthorizationRoute>
          <SubscriptionAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/subscription-manager/view",
      element: (
        <AuthorizationRoute>
          <SubscriptionAdd />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/banner-manager",
      element: (
        <AuthorizationRoute>
          <Banner />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/transaction-manager",
      element: (
        <AuthorizationRoute>
          <Transaction />
        </AuthorizationRoute>
      ),
      name: <UseChange data="SUBSCRIPTION_MANAGER" />,
    },
    {
      path: "/",
      element: <Home />,
      name: <UseChange data="NAV_DASHBOARD" />,
    },
  ],
};

export default AdminRoutes;
