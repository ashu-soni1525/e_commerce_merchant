import React, { useState } from "react";
import { isEmpty } from "lodash";
import { useTranslation } from "react-i18next";
import helpers from "utils/helpers";
import OTableHead from "components/reusable/OTableHead";
import { AiFillEye } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';
import NotificationAdd from "./NotificationAdd";

const NotificationTable = ({
  notifications,
  paginationObj,
  sort,
  setSort,
  pageSize,
  getAllNotifications,
  loading
}) => {
  const { t } = useTranslation();
  const [viewModal, setViewModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});

  // Format notification type
  const formatNotificationType = (type) => {
    const typeMap = {
      'ADMIN_EVENT': t('ADMIN_EVENT'),
      'SYSTEM_ALERT': t('SYSTEM_ALERT'),
      'USER_NOTIFICATION': t('USER_NOTIFICATION'),
      'ORDER_UPDATE': t('ORDER_UPDATE'),
      'SYSTEM_EVENT': t('SYSTEM_EVENT')
    };
    return typeMap[type] || type;
  };


  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusConfig = {
      // Order statuses
      'pending': {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        label: t("PENDING"),
        icon: "⏳"
      },
      'confirmed': {
        bg: "bg-blue-100",
        text: "text-blue-800",
        label: t("CONFIRMED"),
        icon: "✅"
      },
      'packed': {
        bg: "bg-indigo-100",
        text: "text-indigo-800",
        label: t("PACKED"),
        icon: "📦"
      },
      'shipped': {
        bg: "bg-purple-100",
        text: "text-purple-800",
        label: t("SHIPPED"),
        icon: "🚚"
      },
      'out_for_delivery': {
        bg: "bg-teal-100",
        text: "text-teal-800",
        label: t("OUT_FOR_DELIVERY"),
        icon: "🚛"
      },
      'delivered': {
        bg: "bg-green-100",
        text: "text-green-800",
        label: t("DELIVERED"),
        icon: "📬"
      },
      'cancelled': {
        bg: "bg-red-100",
        text: "text-red-800",
        label: t("CANCELLED"),
        icon: "❌"
      },
      'returned': {
        bg: "bg-orange-100",
        text: "text-orange-800",
        label: t("RETURNED"),
        icon: "↩️"
      },
      'refunded': {
        bg: "bg-pink-100",
        text: "text-pink-800",
        label: t("REFUNDED"),
        icon: "💸"
      },
      'failed': {
        bg: "bg-gray-100",
        text: "text-gray-800",
        label: t("FAILED"),
        icon: "⚠️"
      },

      // Cron/System statuses
      'critical': {
        bg: "bg-red-100",
        text: "text-red-800",
        label: t("CRITICAL"),
        icon: "🔴"
      },
      'warning': {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        label: t("WARNING"),
        icon: "🟡"
      },
      'success': {
        bg: "bg-green-100",
        text: "text-green-800",
        label: t("SUCCESS"),
        icon: "✅"
      },
      'info': {
        bg: "bg-blue-100",
        text: "text-blue-800",
        label: t("INFO"),
        icon: "ℹ️"
      }
    };

    // Get the status from meta or use severity for system alerts
    const getStatus = (item) => {
      if (item.meta?.status) return item.meta.status;
      if (item.meta?.severity) return item.meta.severity;
      return 'info';
    };

    const statusValue = status || 'info';
    const config = statusConfig[statusValue.toLowerCase()] || {
      bg: "bg-gray-100",
      text: "text-gray-800",
      label: statusValue.charAt(0).toUpperCase() + statusValue.slice(1),
      icon: "❓"
    };

    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <span className="mr-1">{config.icon}</span>
        {config.label}
      </div>
    );
  };

  // Usage in your table cell:


  // Format notification title
  const formatNotificationTitle = (title, meta) => {
    if (title === 'ADMIN_ORDER_STATUS_UPDATED' && meta?.orderId && meta?.status) {
      return t('ORDER_STATUS_UPDATED', {
        orderId: meta.orderId.substring(0, 8),
        status: meta.status
      });
    }

    if (title === 'Merchant settlement cron failed') {
      return t('SETTLEMENT_CRON_FAILED');
    }

    return t(title) || title;
  };

  // Format notification description
  const formatNotificationDescription = (description, meta) => {
    if (description === 'ADMIN_ORDER_STATUS_UPDATED' && meta?.orderId && meta?.status) {
      return t('ORDER_STATUS_UPDATED_DESC', {
        orderId: meta.orderId,
        status: t(meta.status.toUpperCase())
      });
    }

    if (description.includes('connection') && description.includes('closed')) {
      return t('DATABASE_CONNECTION_ERROR');
    }

    if (description.includes('Connection interrupted')) {
      return t('DATABASE_TIMEOUT_ERROR');
    }

    return description;
  };

  // Get severity badge
  const SeverityBadge = ({ severity }) => {
    const severityConfig = {
      'critical': {
        bg: 'bg-red-100',
        text: 'text-red-800',
        label: t('CRITICAL'),
        icon: '🔴'
      },
      'high': {
        bg: 'bg-orange-100',
        text: 'text-orange-800',
        label: t('HIGH'),
        icon: '🟠'
      },
      'medium': {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        label: t('MEDIUM'),
        icon: '🟡'
      },
      'low': {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        label: t('LOW'),
        icon: '🔵'
      },
      'info': {
        bg: 'bg-gray-100',
        text: 'text-gray-800',
        label: t('INFO'),
        icon: 'ℹ️'
      }
    };

    const config = severityConfig[severity] || {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      label: severity || t('INFO'),
      icon: '❓'
    };

    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <span className="mr-1">{config.icon}</span>
        {config.label}
      </div>
    );
  };

  // Get read status badge
  const ReadStatusBadge = ({ isRead }) => {
    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${isRead ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
        }`}>
        <span className="mr-1">{isRead ? '✓' : '📨'}</span>
        {isRead ? t('READ') : t('UNREAD')}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-3">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-btnBg"></div>
        </div>
      </div>
    );
  }

  if (isEmpty(notifications)) {
    return (
      <div className="p-3">
        <div className="bg-bg border border-border rounded-lg p-8 text-center">
          <div className="text-gray-500 text-lg mb-2">
            {t('NO_NOTIFICATIONS_FOUND')}
          </div>
          <p className="text-gray-400 text-sm">
            {t('NO_NOTIFICATIONS_DESCRIPTION')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3">
      <div className="overflow-x-auto rounded-lg border border-border relative">
        <table className="w-full text-sm text-left">
          <thead className="text-xs border border-border bg-bg text-gray900">
            <tr>
              <th scope="col" className="py-3 px-3">
                {t("S.NO")}
              </th>
              <OTableHead sort={sort} name={"TITLE"} fieldName={"title"} setSort={setSort} />
              <OTableHead sort={sort} name={"TYPE"} fieldName={"type"} setSort={setSort} />
              <OTableHead sort={sort} name={"SEVERITY"} fieldName={"meta.severity"} setSort={setSort} />
              <OTableHead sort={sort} name={"CREATED_AT"} fieldName={"createdAt"} setSort={setSort} />
              <OTableHead sort={sort} name={"STATUS"} fieldName={"isRead"} setSort={setSort} />
              <th scope="col" className="py-3 px-3 text-center">
                {t("ACTIONS")}
              </th>
            </tr>
          </thead>
          <tbody>
            {notifications?.map((item, i) => (
              <tr key={uuidv4()} className="bg-bg border-b border-border hover:bg-gray-50">
                {/* S.NO */}
                <th scope="row" className="py-2 px-3 border-r font-medium text-gray900  text-text ">
                  {i + 1}
                </th>

                {/* TITLE */}
                <td className="py-2 px-3 border-r">
                  <div className="font-medium text-gray900">
                    {formatNotificationTitle(item?.title, item?.meta)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 truncate max-w-[200px]">
                    {formatNotificationDescription(item?.description, item?.meta)}
                  </div>
                </td>

                {/* TYPE */}
                <td className="py-2 px-3 border-r">
                  <div className="font-medium text-gray900">
                    {formatNotificationType(item?.type)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {t('USER_TYPE')}: {item?.userType || 'N/A'}
                  </div>
                </td>

                {/* SEVERITY */}
                <td className="py-2 px-3 border-r">
                  <SeverityBadge severity={item?.meta?.severity || 'info'} />
                </td>

                {/* CREATED AT */}
                <td className="py-2 px-3 border-r">
                  <div className="text-sm">
                    <div className="font-medium text-gray900">
                      {helpers.getDateAndTime(item?.createdAt) || 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500">
                      {helpers.getDateAndTime(item?.createdAt) || ''}
                    </div>
                  </div>
                </td>

                <td className="py-2 px-3 border-r">
                  <StatusBadge status={item.meta?.status || item.meta?.severity} />
                </td>

                {/* ACTIONS */}
                <td className="py-2 px-6 border-l">
                  <div className="flex justify-center">
                    <button
                      onClick={() => {
                        setSelectedItem(item);
                        setViewModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50"
                      title={t("VIEW_DETAILS")}
                    >
                      <AiFillEye className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {viewModal && (


        <NotificationAdd getAllNotifications={getAllNotifications} handleCategory={() => setViewModal(!viewModal)} type={"view"} item={selectedItem} />
        // <NotificationAdd
        //   notification={selectedItem}
        //   onClose={() => {
        //     setViewModal(false);
        //     setSelectedItem({});
        //   }}
        //   onMarkAsRead={() => {

        //     getAllNotifications(); // Refresh the list
        //   }}
        // />
      )}
    </div>
  );
};

export default NotificationTable;