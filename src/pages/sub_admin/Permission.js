const generateManager = (manager, options = {}) => ({
  manager,
  add: options.add ?? false,
  edit: options.edit ?? false,
  view: options.view ?? false,
  shownView: options.shownView ?? true,
  shownAdd: options.shownAdd ?? true,
  shownAll: options.shownAll ?? true,
});

const Permission = [
  generateManager("dashboard", { shownAdd: true, shownAll: true }),
  generateManager("subAdmin-manager", { shownAdd: true, shownAll: true }),
  generateManager("category-manager", { shownAdd: true, shownAll: true }),
  generateManager("sub-category-manager", { shownAdd: true, shownAll: true }),
  generateManager("customer-manager", { shownAdd: true, shownAll: true }),
  generateManager("earning-manager", { shownAdd: true, shownAll: true }),
  generateManager("email-manager", { shownAdd: true, shownAll: true }),
  generateManager("notification-manager", { shownAdd: true, shownAll: true }),
  generateManager("static-page-manager", { shownAdd: true, shownAll: true }),
  generateManager("subscription-manager", { shownAdd: true, shownAll: true }),
  generateManager("banner-manager", { shownAdd: true, shownAll: true }),
  generateManager("settings", { shownAdd: true, shownAll: true }),
  generateManager("FAQ", { shownAdd: true, shownAll: true }),
  generateManager("transaction-manager", { shownAdd: true, shownAll: true }),
];

export default Permission;
