/**
 * Árvore da sidebar do Paces (extraída do HTML do tema).
 * `slug` = nome da página original sem `.html`; é também o hash da rota.
 */
export type NavNode = {
  label: string;
  /** Selo ao lado do rótulo, como no tema. */
  badge?: { label: string; tone?: "danger" | "success" | "primary" };
  /** Slug da rota. Ausente em grupos que só expandem. */
  slug?: string;
  /** Nome do ícone Iconify (ex.: `tabler:dashboard`). */
  icon?: string;
  children?: NavNode[];
};

export type NavSection = {
  title: string;
  items: NavNode[];
};

export const NAV_TREE: NavSection[] = [
  {
    "title": "Main",
    "items": [
      {
        "label": "Dashboards",
        "icon": "tabler:dashboard",
        "children": [
          {
            "label": "Ecommerce",
            "slug": "index"
          },
          {
            "label": "Analytics",
            "slug": "dashboard-analytics"
          },
          {
            "label": "CRM",
            "slug": "dashboard-crm"
          },
          {
            "label": "Finance",
            "slug": "dashboard-finance"
          },
          {
            "label": "Projects",
            "slug": "dashboard-projects"
          }
        ]
      }
    ]
  },
  {
    "title": "Apps",
    "items": [
      {
        "label": "Ecommerce",
        "icon": "tabler:basket",
        "children": [
          {
            "label": "Products",
            "children": [
              {
                "label": "Products",
                "slug": "apps-ecommerce-products"
              },
              {
                "label": "Products Grid",
                "slug": "apps-ecommerce-products-grid"
              },
              {
                "label": "Product Details",
                "slug": "apps-ecommerce-product-details"
              },
              {
                "label": "Add Product",
                "slug": "apps-ecommerce-product-add"
              }
            ]
          },
          {
            "label": "Categories",
            "slug": "apps-ecommerce-categories"
          },
          {
            "label": "Orders",
            "children": [
              {
                "label": "Orders",
                "slug": "apps-ecommerce-orders"
              },
              {
                "label": "Order Details",
                "slug": "apps-ecommerce-order-details"
              },
              {
                "label": "Add/Edit Order",
                "slug": "apps-ecommerce-order-add"
              }
            ]
          },
          {
            "label": "Customers",
            "slug": "apps-ecommerce-customers"
          },
          {
            "label": "Cart",
            "slug": "apps-ecommerce-cart"
          },
          {
            "label": "Checkout",
            "slug": "apps-ecommerce-checkout"
          },
          {
            "label": "Sellers",
            "children": [
              {
                "label": "Sellers",
                "slug": "apps-ecommerce-sellers"
              },
              {
                "label": "Sellers Details",
                "slug": "apps-ecommerce-seller-details"
              }
            ]
          },
          {
            "label": "Refunds",
            "slug": "apps-ecommerce-refunds"
          },
          {
            "label": "Reviews",
            "slug": "apps-ecommerce-reviews"
          },
          {
            "label": "Inventory",
            "children": [
              {
                "label": "Warehouse",
                "slug": "apps-ecommerce-warehouse"
              },
              {
                "label": "Product Stocks",
                "slug": "apps-ecommerce-product-stocks"
              },
              {
                "label": "Purchased Orders",
                "slug": "apps-ecommerce-purchased-orders"
              }
            ]
          },
          {
            "label": "Reports",
            "children": [
              {
                "label": "Product Views",
                "slug": "apps-ecommerce-product-views"
              },
              {
                "label": "Sales",
                "slug": "apps-ecommerce-sales"
              }
            ]
          },
          {
            "label": "Attributes",
            "slug": "apps-ecommerce-attributes"
          },
          {
            "label": "Settings",
            "slug": "apps-ecommerce-settings"
          }
        ]
      },
      {
        "label": "Chat",
        "slug": "apps-chat",
        "icon": "tabler:message"
      },
      {
        "label": "Projects",
        "icon": "tabler:briefcase",
        "children": [
          {
            "label": "My Projects",
            "slug": "apps-projects-grid"
          },
          {
            "label": "Projects List",
            "slug": "apps-projects-list"
          },
          {
            "label": "View Project",
            "slug": "apps-projects-details"
          },
          {
            "label": "Kanban Board",
            "slug": "apps-projects-kanban"
          },
          {
            "label": "Team Board",
            "slug": "apps-projects-team-board"
          },
          {
            "label": "Activity Steam",
            "slug": "apps-projects-activity"
          }
        ]
      },
      {
        "label": "Tasks",
        "icon": "tabler:list-check",
        "children": [
          {
            "label": "Task List",
            "slug": "apps-task-list"
          },
          {
            "label": "Task Details",
            "slug": "apps-task-details"
          },
          {
            "label": "Create Task",
            "slug": "apps-task-create"
          }
        ]
      },
      {
        "label": "Invoice",
        "icon": "tabler:invoice",
        "children": [
          {
            "label": "Invoices",
            "slug": "apps-invoice-list"
          },
          {
            "label": "Single Invoice",
            "slug": "apps-invoice-details"
          },
          {
            "label": "New Invoice",
            "slug": "apps-invoice-create"
          }
        ]
      },
      {
        "label": "CRM",
        "icon": "tabler:heart-handshake",
        "children": [
          {
            "label": "Contacts",
            "slug": "apps-crm-contacts"
          },
          {
            "label": "Opportunities",
            "slug": "apps-crm-opportunities"
          },
          {
            "label": "Deals",
            "slug": "apps-crm-deals"
          },
          {
            "label": "Leads",
            "slug": "apps-crm-leads"
          },
          {
            "label": "Pipeline",
            "slug": "apps-crm-pipeline"
          },
          {
            "label": "Campaign",
            "slug": "apps-crm-campaign"
          },
          {
            "label": "Proposals",
            "slug": "apps-crm-proposals"
          },
          {
            "label": "Estimations",
            "slug": "apps-crm-estimations"
          },
          {
            "label": "Customers",
            "slug": "apps-crm-customers"
          },
          {
            "label": "Activities",
            "slug": "apps-crm-activities"
          }
        ]
      },
      {
        "label": "Users",
        "icon": "tabler:users",
        "children": [
          {
            "label": "Contacts",
            "slug": "apps-users-contacts"
          },
          {
            "label": "Profile",
            "slug": "apps-users-profile"
          },
          {
            "label": "Account Settings",
            "slug": "apps-users-account-settings"
          },
          {
            "label": "Roles",
            "slug": "apps-users-roles"
          },
          {
            "label": "Role Details",
            "slug": "apps-users-role-details"
          },
          {
            "label": "Permissions",
            "slug": "apps-users-permissions"
          }
        ]
      },
      {
        "label": "Finance",
        "icon": "tabler:wallet",
        "children": [
          {
            "label": "Expenses",
            "children": [
              {
                "label": "Expenses",
                "slug": "apps-finance-expenses"
              },
              {
                "label": "Expense Category",
                "slug": "apps-finance-expense-category"
              }
            ]
          },
          {
            "label": "Income",
            "slug": "apps-finance-income"
          },
          {
            "label": "Transactions",
            "slug": "apps-finance-transactions"
          },
          {
            "label": "Banks & Cards",
            "slug": "apps-finance-banks-cards"
          }
        ]
      },
      {
        "label": "HRM",
        "icon": "tabler:accessible",
        "children": [
          {
            "label": "Staffs",
            "children": [
              {
                "label": "Staffs List",
                "slug": "apps-hrm-staffs"
              },
              {
                "label": "Staff Profile",
                "slug": "apps-hrm-staff-profile"
              },
              {
                "label": "Add Staffs",
                "slug": "apps-hrm-staff-add"
              }
            ]
          },
          {
            "label": "Departments",
            "slug": "apps-hrm-departments"
          },
          {
            "label": "Attendance",
            "slug": "apps-hrm-attendance"
          },
          {
            "label": "Leaves",
            "children": [
              {
                "label": "Leaves",
                "slug": "apps-hrm-leaves"
              },
              {
                "label": "Add Leave",
                "slug": "apps-hrm-leave-add"
              }
            ]
          },
          {
            "label": "Holidays",
            "slug": "apps-hrm-holidays"
          },
          {
            "label": "Payroll",
            "slug": "apps-hrm-payroll"
          },
          {
            "label": "Create Salary Slip",
            "slug": "apps-hrm-create-salary-slip"
          }
        ]
      },
      {
        "label": "Email",
    "badge": { "label": "New", "tone": "danger" },
        "icon": "tabler:mailbox",
        "children": [
          {
            "label": "Inbox",
            "slug": "apps-email-inbox"
          },
          {
            "label": "Details",
            "slug": "apps-email-details"
          },
          {
            "label": "Compose",
            "slug": "apps-email-compose"
          }
        ]
      },
      {
        "label": "Support Center",
        "icon": "tabler:headset",
        "children": [
          {
            "label": "Ticket List",
            "slug": "apps-ticket-list"
          },
          {
            "label": "Ticket Details",
            "slug": "apps-ticket-details"
          },
          {
            "label": "New Ticket",
            "slug": "apps-ticket-create"
          }
        ]
      },
      {
        "label": "Promo",
        "icon": "tabler:discount",
        "children": [
          {
            "label": "Coupons",
            "slug": "apps-promo-coupons"
          },
          {
            "label": "Gift Cards",
            "slug": "apps-promo-gift-cards"
          },
          {
            "label": "Discounts",
            "slug": "apps-promo-discounts"
          }
        ]
      },
      {
        "label": "More Apps",
        "icon": "tabler:apps",
        "children": [
          {
            "label": "Social Feed",
            "slug": "apps-social-feed"
          },
          {
            "label": "Pro AI",
            "slug": "apps-pro-ai"
          },
          {
            "label": "File Manager",
            "slug": "apps-file-manager"
          },
          {
            "label": "Calendar",
            "slug": "apps-calendar"
          },
          {
            "label": "Companies",
            "slug": "apps-companies"
          },
          {
            "label": "Todo",
            "slug": "apps-todo"
          },
          {
            "label": "Pin Board",
            "slug": "apps-pin-board"
          },
          {
            "label": "Clients",
            "slug": "apps-clients"
          },
          {
            "label": "Outlook View",
            "slug": "apps-outlook"
          },
          {
            "label": "Vote List",
            "slug": "apps-vote-list"
          },
          {
            "label": "Issue Tracker",
            "slug": "apps-issue-tracker"
          },
          {
            "label": "API Keys",
            "slug": "apps-api-keys"
          },
          {
            "label": "Manage Apps",
            "slug": "apps-manage"
          },
          {
            "label": "Blog",
            "children": [
              {
                "label": "Blog List",
                "slug": "apps-blog-list"
              },
              {
                "label": "Blog Grid",
                "slug": "apps-blog-grid"
              },
              {
                "label": "Article",
                "slug": "apps-blog-article"
              },
              {
                "label": "Add Article",
                "slug": "apps-blog-add"
              }
            ]
          },
          {
            "label": "Forum",
            "children": [
              {
                "label": "Forum View",
                "slug": "apps-forum-view"
              },
              {
                "label": "Forum Post",
                "slug": "apps-forum-post"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "Custom Pages",
    "items": [
      {
        "label": "Pages",
        "icon": "tabler:files",
        "children": [
          {
            "label": "About Us",
            "slug": "pages-about-us"
          },
          {
            "label": "Contact Us",
            "slug": "pages-contact-us"
          },
          {
            "label": "Pricing",
            "slug": "pages-pricing"
          },
          {
            "label": "Empty Page",
            "slug": "pages-empty"
          },
          {
            "label": "Timeline",
            "slug": "pages-timeline"
          },
          {
            "label": "Gallery",
            "slug": "pages-gallery"
          },
          {
            "label": "FAQ",
            "slug": "pages-faq"
          },
          {
            "label": "Sitemap",
            "slug": "pages-sitemap"
          },
          {
            "label": "Search Results",
            "slug": "pages-search-results"
          },
          {
            "label": "Coming Soon",
            "slug": "pages-coming-soon"
          },
          {
            "label": "Privacy Policy",
            "slug": "pages-privacy-policy"
          },
          {
            "label": "Terms & Conditions",
            "slug": "pages-terms-conditions"
          }
        ]
      },
      {
        "label": "Plugins",
        "icon": "tabler:cpu",
        "children": [
          {
            "label": "Sortable List",
            "slug": "plugins-sortable"
          },
          {
            "label": "PDF Viewer",
            "slug": "plugins-pdf-viewer"
          },
          {
            "label": "i18 Support",
            "slug": "plugins-i18"
          },
          {
            "label": "Sweet Alerts",
            "slug": "plugins-sweet-alerts"
          },
          {
            "label": "Idle Timer",
            "slug": "plugins-idle-timer"
          },
          {
            "label": "Password Meter",
            "slug": "plugins-pass-meter"
          },
          {
            "label": "Clipboard",
            "slug": "plugins-clipboard"
          },
          {
            "label": "Tree View",
            "slug": "plugins-tree-view"
          },
          {
            "label": "Masonry",
            "slug": "plugins-masonry"
          },
          {
            "label": "Tour",
            "slug": "plugins-tour"
          },
          {
            "label": "Animation",
            "slug": "plugins-animation"
          },
          {
            "label": "Video Player",
            "slug": "plugins-video-player"
          }
        ]
      },
      {
        "label": "Authentication",
        "icon": "tabler:password-user",
        "children": [
          {
            "label": "Basic",
            "children": [
              {
                "label": "Sign In",
                "slug": "auth-sign-in"
              },
              {
                "label": "Sign Up",
                "slug": "auth-sign-up"
              },
              {
                "label": "Reset Password",
                "slug": "auth-reset-pass"
              },
              {
                "label": "New Password",
                "slug": "auth-new-pass"
              },
              {
                "label": "Two Factor",
                "slug": "auth-two-factor"
              },
              {
                "label": "Lock Screen",
                "slug": "auth-lock-screen"
              },
              {
                "label": "Success Mail",
                "slug": "auth-success-mail"
              },
              {
                "label": "Login with PIN",
                "slug": "auth-login-pin"
              },
              {
                "label": "Delete Account",
                "slug": "auth-delete-account"
              }
            ]
          },
          {
            "label": "Card",
            "children": [
              {
                "label": "Sign In",
                "slug": "auth-card-sign-in"
              },
              {
                "label": "Sign Up",
                "slug": "auth-card-sign-up"
              },
              {
                "label": "Reset Password",
                "slug": "auth-card-reset-pass"
              },
              {
                "label": "New Password",
                "slug": "auth-card-new-pass"
              },
              {
                "label": "Two Factor",
                "slug": "auth-card-two-factor"
              },
              {
                "label": "Lock Screen",
                "slug": "auth-card-lock-screen"
              },
              {
                "label": "Success Mail",
                "slug": "auth-card-success-mail"
              },
              {
                "label": "Login with PIN",
                "slug": "auth-card-login-pin"
              },
              {
                "label": "Delete Account",
                "slug": "auth-card-delete-account"
              }
            ]
          },
          {
            "label": "Split",
            "children": [
              {
                "label": "Sign In",
                "slug": "auth-split-sign-in"
              },
              {
                "label": "Sign Up",
                "slug": "auth-split-sign-up"
              },
              {
                "label": "Reset Password",
                "slug": "auth-split-reset-pass"
              },
              {
                "label": "New Password",
                "slug": "auth-split-new-pass"
              },
              {
                "label": "Two Factor",
                "slug": "auth-split-two-factor"
              },
              {
                "label": "Lock Screen",
                "slug": "auth-split-lock-screen"
              },
              {
                "label": "Success Mail",
                "slug": "auth-split-success-mail"
              },
              {
                "label": "Login with PIN",
                "slug": "auth-split-login-pin"
              },
              {
                "label": "Delete Account",
                "slug": "auth-split-delete-account"
              }
            ]
          }
        ]
      },
      {
        "label": "Error Pages",
        "icon": "tabler:alert-triangle",
        "children": [
          {
            "label": "400 Bad Request",
            "slug": "error-400"
          },
          {
            "label": "401 Unauthorized",
            "slug": "error-401"
          },
          {
            "label": "403 Forbidden",
            "slug": "error-403"
          },
          {
            "label": "404 Not Found",
            "slug": "error-404"
          },
          {
            "label": "408 Request Timeout",
            "slug": "error-408"
          },
          {
            "label": "500 Internal Server",
            "slug": "error-500"
          },
          {
            "label": "Maintenance",
            "slug": "error-maintenance"
          }
        ]
      }
    ]
  },
  {
    "title": "Layouts",
    "items": [
      {
        "label": "Layout Options",
        "icon": "tabler:layout",
        "children": [
          {
            "label": "Horizontal",
            "slug": "layouts-horizontal"
          },
          {
            "label": "Boxed",
            "slug": "layouts-boxed"
          },
          {
            "label": "Scrollable",
            "slug": "layouts-scrollable"
          },
          {
            "label": "Compact",
            "slug": "layouts-compact"
          },
          {
            "label": "Preloader",
            "slug": "layouts-preloader"
          }
        ]
      },
      {
        "label": "Sidebars",
        "icon": "tabler:layout-sidebar-inactive",
        "children": [
          {
            "label": "Light Menu",
            "slug": "layouts-sidebar-light"
          },
          {
            "label": "Gradient Menu",
            "slug": "layouts-sidebar-gradient"
          },
          {
            "label": "Gray Menu",
            "slug": "layouts-sidebar-gray"
          },
          {
            "label": "Image Menu",
            "slug": "layouts-sidebar-image"
          },
          {
            "label": "Compact Menu",
            "slug": "layouts-sidebar-compact"
          },
          {
            "label": "On Hover Menu",
            "slug": "layouts-sidebar-on-hover"
          },
          {
            "label": "Offcanvas Menu",
            "slug": "layouts-sidebar-offcanvas"
          },
          {
            "label": "No Icons with Lines",
            "slug": "layouts-sidebar-no-icons"
          },
          {
            "label": "Sidebar with Lines",
            "slug": "layouts-sidebar-with-lines"
          }
        ]
      },
      {
        "label": "Topbar",
        "icon": "tabler:layout-bottombar",
        "children": [
          {
            "label": "Dark Topbar",
            "slug": "layouts-topbar-dark"
          },
          {
            "label": "Gray Topbar",
            "slug": "layouts-topbar-gray"
          },
          {
            "label": "Gradient Topbar",
            "slug": "layouts-topbar-gradient"
          }
        ]
      }
    ]
  },
  {
    "title": "Components",
    "items": [
      {
        "label": "Base UI",
        "icon": "tabler:components",
        "children": [
          {
            "label": "Accordions",
            "slug": "ui-accordions"
          },
          {
            "label": "Alerts",
            "slug": "ui-alerts"
          },
          {
            "label": "Buttons",
            "slug": "ui-buttons"
          },
          {
            "label": "Badges",
            "slug": "ui-badges"
          },
          {
            "label": "Colors",
            "slug": "ui-colors"
          },
          {
            "label": "Breadcrumb",
            "slug": "ui-breadcrumb"
          },
          {
            "label": "Cards",
            "slug": "ui-cards"
          },
          {
            "label": "Carousel",
            "slug": "ui-carousel"
          },
          {
            "label": "Collapse",
            "slug": "ui-collapse"
          },
          {
            "label": "Images",
            "slug": "ui-images"
          },
          {
            "label": "Dropdowns",
            "slug": "ui-dropdowns"
          },
          {
            "label": "Videos",
            "slug": "ui-videos"
          },
          {
            "label": "Links",
            "slug": "ui-links"
          },
          {
            "label": "List Group",
            "slug": "ui-list-group"
          },
          {
            "label": "Modals",
            "slug": "ui-modals"
          },
          {
            "label": "Notifications",
            "slug": "ui-notifications"
          },
          {
            "label": "Offcanvas",
            "slug": "ui-offcanvas"
          },
          {
            "label": "Placeholders",
            "slug": "ui-placeholders"
          },
          {
            "label": "Pagination",
            "slug": "ui-pagination"
          },
          {
            "label": "Popovers",
            "slug": "ui-popovers"
          },
          {
            "label": "Progress",
            "slug": "ui-progress"
          },
          {
            "label": "Scrollspy",
            "slug": "ui-scrollspy"
          },
          {
            "label": "Spinners",
            "slug": "ui-spinners"
          },
          {
            "label": "Tabs",
            "slug": "ui-tabs"
          },
          {
            "label": "Tooltips",
            "slug": "ui-tooltips"
          },
          {
            "label": "Typography",
            "slug": "ui-typography"
          },
          {
            "label": "Utilities",
            "slug": "ui-utilities"
          }
        ]
      },
      {
        "label": "Widgets",
        "icon": "tabler:category",
        "children": [
          {
            "label": "Charts",
            "slug": "widgets-charts"
          },
          {
            "label": "Mixed",
            "slug": "widgets-mixed"
          },
          {
            "label": "Social",
            "slug": "widgets-social"
          },
          {
            "label": "Statistics",
            "slug": "widgets-statistics"
          },
          {
            "label": "Weather",
            "slug": "widgets-weather"
          }
        ]
      },
      {
        "label": "Charts",
        "icon": "tabler:chart-donut",
        "children": [
          {
            "label": "Apex Charts",
            "children": [
              {
                "label": "Area",
                "slug": "charts-apex-area"
              },
              {
                "label": "Bar",
                "slug": "charts-apex-bar"
              },
              {
                "label": "Bubble",
                "slug": "charts-apex-bubble"
              },
              {
                "label": "Candlestick",
                "slug": "charts-apex-candlestick"
              },
              {
                "label": "Column",
                "slug": "charts-apex-column"
              },
              {
                "label": "Heatmap",
                "slug": "charts-apex-heatmap"
              },
              {
                "label": "Line",
                "slug": "charts-apex-line"
              },
              {
                "label": "Mixed",
                "slug": "charts-apex-mixed"
              },
              {
                "label": "Timeline",
                "slug": "charts-apex-timeline"
              },
              {
                "label": "Boxplot",
                "slug": "charts-apex-boxplot"
              },
              {
                "label": "Treemap",
                "slug": "charts-apex-treemap"
              },
              {
                "label": "Pie",
                "slug": "charts-apex-pie"
              },
              {
                "label": "Radar",
                "slug": "charts-apex-radar"
              },
              {
                "label": "RadialBar",
                "slug": "charts-apex-radialbar"
              },
              {
                "label": "Scatter",
                "slug": "charts-apex-scatter"
              },
              {
                "label": "Polar Area",
                "slug": "charts-apex-polar-area"
              },
              {
                "label": "Sparklines",
                "slug": "charts-apex-sparklines"
              },
              {
                "label": "Range",
                "slug": "charts-apex-range"
              },
              {
                "label": "Funnel",
                "slug": "charts-apex-funnel"
              },
              {
                "label": "Slope",
                "slug": "charts-apex-slope"
              }
            ]
          },
          {
            "label": "Echarts",
            "children": [
              {
                "label": "Line",
                "slug": "charts-echart-line"
              },
              {
                "label": "Bar",
                "slug": "charts-echart-bar"
              },
              {
                "label": "Pie",
                "slug": "charts-echart-pie"
              },
              {
                "label": "Scatter",
                "slug": "charts-echart-scatter"
              },
              {
                "label": "GEO Map",
                "slug": "charts-echart-geo-map"
              },
              {
                "label": "Gauge",
                "slug": "charts-echart-gauge"
              },
              {
                "label": "Candlestick",
                "slug": "charts-echart-candlestick"
              },
              {
                "label": "Area",
                "slug": "charts-echart-area"
              },
              {
                "label": "Radar",
                "slug": "charts-echart-radar"
              },
              {
                "label": "Heatmap",
                "slug": "charts-echart-heatmap"
              },
              {
                "label": "Other",
                "slug": "charts-echart-other"
              }
            ]
          },
          {
            "label": "Chart Js",
            "children": [
              {
                "label": "Area",
                "slug": "charts-chartjs-area"
              },
              {
                "label": "Bar",
                "slug": "charts-chartjs-bar"
              },
              {
                "label": "Line",
                "slug": "charts-chartjs-line"
              },
              {
                "label": "Other",
                "slug": "charts-chartjs-other"
              }
            ]
          }
        ]
      },
      {
        "label": "Forms",
        "icon": "tabler:clipboard-list",
        "children": [
          {
            "label": "Basic Elements",
            "slug": "form-elements"
          },
          {
            "label": "Validation",
            "slug": "form-validation"
          },
          {
            "label": "Wizard",
            "slug": "form-wizard"
          },
          {
            "label": "Select",
            "slug": "form-select"
          },
          {
            "label": "Pickers",
            "slug": "form-pickers"
          },
          {
            "label": "File Uploads",
            "slug": "form-fileuploads"
          },
          {
            "label": "Text Editors",
            "slug": "form-text-editors"
          },
          {
            "label": "Range Slider",
            "slug": "form-range-slider"
          },
          {
            "label": "Image Cropper",
            "slug": "form-cropper"
          },
          {
            "label": "Layouts",
            "slug": "form-layout"
          },
          {
            "label": "Other Plugins",
            "slug": "form-other-plugin"
          }
        ]
      },
      {
        "label": "Tables",
        "icon": "tabler:table-column",
        "children": [
          {
            "label": "Static Tables",
            "slug": "tables-static"
          },
          {
            "label": "Custom Tables",
            "slug": "tables-custom"
          },
          {
            "label": "DataTables",
          "badge": { "label": "15", "tone": "success" },
            "children": [
              {
                "label": "Basic",
                "slug": "tables-datatables-basic"
              },
              {
                "label": "Export Data",
                "slug": "tables-datatables-export-data"
              },
              {
                "label": "Select",
                "slug": "tables-datatables-select"
              },
              {
                "label": "Ajax",
                "slug": "tables-datatables-ajax"
              },
              {
                "label": "Javascript Source",
                "slug": "tables-datatables-javascript"
              },
              {
                "label": "Data Rendering",
                "slug": "tables-datatables-rendering"
              },
              {
                "label": "Scroll",
                "slug": "tables-datatables-scroll"
              },
              {
                "label": "Fixed Columns",
                "slug": "tables-datatables-fixed-columns"
              },
              {
                "label": "Fixed Header",
                "slug": "tables-datatables-fixed-header"
              },
              {
                "label": "Show & Hide Column",
                "slug": "tables-datatables-columns"
              },
              {
                "label": "Child Rows",
                "slug": "tables-datatables-child-rows"
              },
              {
                "label": "Column Searching",
                "slug": "tables-datatables-column-searching"
              },
              {
                "label": "Range Search",
                "slug": "tables-datatables-range-search"
              },
              {
                "label": "Add Rows",
                "slug": "tables-datatables-rows-add"
              },
              {
                "label": "Checkbox Select",
                "slug": "tables-datatables-checkbox-select"
              }
            ]
          }
        ]
      },
      {
        "label": "Icons",
        "icon": "tabler:icons",
        "children": [
          {
            "label": "Tabler",
            "slug": "icons-tabler"
          },
          {
            "label": "Lucide",
            "slug": "icons-lucide"
          },
          {
            "label": "Remix",
            "slug": "icons-remix"
          },
          {
            "label": "Solar Duotone",
            "slug": "icons-solar-duotone"
          },
          {
            "label": "Flags",
            "slug": "icons-flags"
          }
        ]
      },
      {
        "label": "Maps",
        "icon": "tabler:map",
        "children": [
          {
            "label": "Google Maps",
            "slug": "maps-google"
          },
          {
            "label": "Vector Maps",
            "slug": "maps-vector"
          },
          {
            "label": "Leaflet Maps",
            "slug": "maps-leaflet"
          }
        ]
      }
    ]
  }
];
