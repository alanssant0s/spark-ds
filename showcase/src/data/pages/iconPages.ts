/** Gerado a partir do HTML do Paces (icons-*). Nomes no formato Iconify `conjunto:icone`. */

export type IconSetId = "tabler" | "lucide" | "remix" | "solar";

/** Um ícone de demonstração, com as classes utilitárias já mapeadas para tokens `ds-*`. */
export type IconSpecimen = {
  name: string;
  className: string;
};

/** Bloco "Usage", "Colors", "Fill Colors" ou "Sizes" do card Overview. */
export type IconSpecimenSection = {
  title: string;
  /** Trecho de código mostrado sob o título. */
  code: string;
  /** Cada item é uma linha de ícones. */
  rows: IconSpecimen[][];
};

export type IconTile = {
  name: string;
  label: string;
};

export type IconPageContent = {
  description: string;
  sections: IconSpecimenSection[];
  /** Ícones em destaque, com rótulo, da seção "Icons". */
  tiles: IconTile[];
  viewAll: { href: string; label: string };
};

export const ICON_PAGES: Record<IconSetId, IconPageContent> = {
  "tabler": {
    "description": "Free and open source icons designed to make your website or app attractive, visually consistent and simply beautiful.",
    "sections": [
      {
        "title": "Usage",
        "code": "<i class=\"iconify tabler--xxxx\"></i>",
        "rows": [
          [
            {
              "name": "tabler:phone",
              "className": "text-2xl"
            },
            {
              "name": "tabler:ad-2",
              "className": "text-2xl"
            },
            {
              "name": "tabler:device-desktop",
              "className": "text-2xl"
            },
            {
              "name": "tabler:device-tablet",
              "className": "text-2xl"
            },
            {
              "name": "tabler:device-gamepad",
              "className": "text-2xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Colors",
        "code": "<i class=\"iconify tabler--xxxx text-xxxx\"></i>",
        "rows": [
          [
            {
              "name": "tabler:camera",
              "className": "text-ds-primary text-2xl"
            },
            {
              "name": "tabler:chart-pie-2",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "tabler:bell",
              "className": "text-ds-success text-2xl"
            },
            {
              "name": "tabler:credit-card",
              "className": "text-ds-info text-2xl"
            },
            {
              "name": "tabler:cloud",
              "className": "text-ds-warning text-2xl"
            },
            {
              "name": "tabler:mail",
              "className": "text-ds-danger text-2xl"
            },
            {
              "name": "tabler:lock",
              "className": "text-ds-ink text-2xl"
            },
            {
              "name": "tabler:user",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "tabler:star",
              "className": "text-ds-hairline text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Sizes",
        "code": "<i class=\"iconify tabler--xxxx text-xxxx\"></i>",
        "rows": [
          [
            {
              "name": "tabler:phone",
              "className": "text-xs"
            },
            {
              "name": "tabler:ad-2",
              "className": "text-sm"
            },
            {
              "name": "tabler:device-desktop",
              "className": "text-base"
            },
            {
              "name": "tabler:device-tablet",
              "className": "text-lg"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-2xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-3xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-4xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-5xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-6xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-7xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-8xl"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-9xl"
            }
          ],
          [
            {
              "name": "tabler:device-watch",
              "className": ""
            },
            {
              "name": "tabler:device-watch",
              "className": "size-3.25"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-3.75"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-base"
            },
            {
              "name": "tabler:device-watch",
              "className": "text-lg"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-6"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-8"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-9"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-10.5"
            },
            {
              "name": "tabler:device-watch",
              "className": "size-15"
            }
          ]
        ]
      }
    ],
    "tiles": [
      {
        "name": "tabler:phone",
        "label": "Phone"
      },
      {
        "name": "tabler:ad-2",
        "label": "Ad 2"
      },
      {
        "name": "tabler:headphones",
        "label": "Headphones"
      },
      {
        "name": "tabler:camera",
        "label": "Camera"
      },
      {
        "name": "tabler:device-watch",
        "label": "Watch"
      },
      {
        "name": "tabler:microphone",
        "label": "Microphone"
      },
      {
        "name": "tabler:headset",
        "label": "Headset"
      },
      {
        "name": "tabler:device-tablet",
        "label": "Tablet"
      },
      {
        "name": "tabler:device-gamepad",
        "label": "Gamepad"
      },
      {
        "name": "tabler:printer",
        "label": "Printer"
      },
      {
        "name": "tabler:device-speaker",
        "label": "Speaker"
      },
      {
        "name": "tabler:database",
        "label": "Database"
      },
      {
        "name": "tabler:cloud",
        "label": "Cloud"
      },
      {
        "name": "tabler:wifi",
        "label": "Wi-Fi"
      },
      {
        "name": "tabler:bluetooth",
        "label": "Bluetooth"
      },
      {
        "name": "tabler:usb",
        "label": "USB"
      },
      {
        "name": "tabler:folder",
        "label": "Folder"
      },
      {
        "name": "tabler:lock",
        "label": "Lock"
      },
      {
        "name": "tabler:key",
        "label": "Key"
      },
      {
        "name": "tabler:shield",
        "label": "Shield"
      },
      {
        "name": "tabler:paperclip",
        "label": "Paperclip"
      },
      {
        "name": "tabler:bell",
        "label": "Bell"
      },
      {
        "name": "tabler:search",
        "label": "Search"
      },
      {
        "name": "tabler:briefcase",
        "label": "Briefcase"
      },
      {
        "name": "tabler:shopping-cart",
        "label": "Cart"
      },
      {
        "name": "tabler:file",
        "label": "File"
      },
      {
        "name": "tabler:book",
        "label": "Book"
      },
      {
        "name": "tabler:mail",
        "label": "Mail"
      },
      {
        "name": "tabler:user",
        "label": "User"
      },
      {
        "name": "tabler:user-circle",
        "label": "User Circle"
      },
      {
        "name": "tabler:phone-call",
        "label": "Phone Call"
      },
      {
        "name": "tabler:music",
        "label": "Music"
      },
      {
        "name": "tabler:movie",
        "label": "Movie"
      },
      {
        "name": "tabler:file-upload",
        "label": "Upload"
      },
      {
        "name": "tabler:cloud-upload",
        "label": "Cloud Upload"
      },
      {
        "name": "tabler:share",
        "label": "Share"
      },
      {
        "name": "tabler:arrow-right",
        "label": "Arrow Right"
      },
      {
        "name": "tabler:arrow-left",
        "label": "Arrow Left"
      },
      {
        "name": "tabler:arrow-up",
        "label": "Arrow Up"
      },
      {
        "name": "tabler:arrow-down",
        "label": "Arrow Down"
      },
      {
        "name": "tabler:search",
        "label": "Search"
      },
      {
        "name": "tabler:refresh",
        "label": "Refresh"
      }
    ],
    "viewAll": {
      "href": "https://tabler.io/icons",
      "label": "View All Icons"
    }
  },
  "lucide": {
    "description": "Lucide is an open-source library of clean, scalable SVG icons for web and app development, offering easy integration and customization.",
    "sections": [
      {
        "title": "Usage",
        "code": "<i class=\"iconify lucide--xxx\"></i>",
        "rows": [
          [
            {
              "name": "lucide:camera",
              "className": "text-2xl"
            },
            {
              "name": "lucide:heart",
              "className": "text-2xl"
            },
            {
              "name": "lucide:star",
              "className": "text-2xl"
            },
            {
              "name": "lucide:check",
              "className": "text-2xl"
            },
            {
              "name": "lucide:bell",
              "className": "text-2xl"
            },
            {
              "name": "lucide:cloud",
              "className": "text-2xl"
            },
            {
              "name": "lucide:user",
              "className": "text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Colors",
        "code": "<i class=\"iconify lucide--xxx text-xx\"></i>",
        "rows": [
          [
            {
              "name": "lucide:house",
              "className": "text-ds-primary text-2xl"
            },
            {
              "name": "lucide:settings",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "lucide:calendar",
              "className": "text-ds-success text-2xl"
            },
            {
              "name": "lucide:message-circle",
              "className": "text-ds-info text-2xl"
            },
            {
              "name": "lucide:flag",
              "className": "text-ds-warning text-2xl"
            },
            {
              "name": "lucide:folder",
              "className": "text-ds-danger text-2xl"
            },
            {
              "name": "lucide:globe",
              "className": "text-ds-hairline text-2xl"
            },
            {
              "name": "lucide:key",
              "className": "text-ds-ink text-2xl"
            },
            {
              "name": "lucide:layers",
              "className": "text-ds-secondary text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Fill Colors",
        "code": "<i data-lucide=\"xxx\" class=\"text-xx fill-xx\"></i>",
        "rows": [
          [
            {
              "name": "lucide:star",
              "className": "text-ds-primary [&_g]:fill-ds-primary/15 text-2xl"
            },
            {
              "name": "lucide:user",
              "className": "text-ds-secondary [&_g]:fill-ds-secondary/15 text-2xl"
            },
            {
              "name": "lucide:check-circle",
              "className": "text-ds-success [&_g]:fill-ds-success/15 text-2xl"
            },
            {
              "name": "lucide:bell",
              "className": "text-ds-info [&_g]:fill-ds-info/15 text-2xl"
            },
            {
              "name": "lucide:alert-triangle",
              "className": "text-ds-warning [&_g]:fill-ds-warning/15 text-2xl"
            },
            {
              "name": "lucide:file-text",
              "className": "text-ds-danger [&_g]:fill-ds-danger/15 text-2xl"
            },
            {
              "name": "lucide:airplay",
              "className": "text-ds-hairline [&_g]:fill-ds-hairline/15 text-2xl"
            },
            {
              "name": "lucide:lock",
              "className": "text-ds-ink [&_g]:fill-ds-ink/15 text-2xl"
            },
            {
              "name": "lucide:database",
              "className": "text-ds-secondary [&_g]:fill-ds-secondary/15 text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Sizes",
        "code": "<i class=\"iconify lucide--xxxx text-xx\"></i>",
        "rows": [
          [
            {
              "name": "lucide:phone",
              "className": "size-8.75"
            },
            {
              "name": "lucide:badge-dollar-sign",
              "className": "size-7.5"
            },
            {
              "name": "lucide:monitor",
              "className": "size-6"
            },
            {
              "name": "lucide:tablet",
              "className": "size-4.25"
            },
            {
              "name": "lucide:gamepad-2",
              "className": "size-3.5"
            },
            {
              "name": "lucide:watch",
              "className": "size-2.75"
            }
          ],
          [
            {
              "name": "lucide:watch",
              "className": "size-3"
            },
            {
              "name": "lucide:watch",
              "className": "size-3.25"
            },
            {
              "name": "lucide:watch",
              "className": "size-4"
            },
            {
              "name": "lucide:watch",
              "className": "size-4.5"
            },
            {
              "name": "lucide:watch",
              "className": "size-5"
            },
            {
              "name": "lucide:watch",
              "className": "size-6"
            },
            {
              "name": "lucide:watch",
              "className": "size-8"
            },
            {
              "name": "lucide:watch",
              "className": "size-9"
            },
            {
              "name": "lucide:watch",
              "className": "size-10.5"
            },
            {
              "name": "lucide:watch",
              "className": "size-15"
            }
          ]
        ]
      }
    ],
    "tiles": [
      {
        "name": "lucide:phone",
        "label": "Phone"
      },
      {
        "name": "lucide:badge-percent",
        "label": "Ad 2"
      },
      {
        "name": "lucide:headphones",
        "label": "Headphones"
      },
      {
        "name": "lucide:camera",
        "label": "Camera"
      },
      {
        "name": "lucide:watch",
        "label": "Watch"
      },
      {
        "name": "lucide:mic",
        "label": "Microphone"
      },
      {
        "name": "lucide:headset",
        "label": "Headset"
      },
      {
        "name": "lucide:tablet",
        "label": "Tablet"
      },
      {
        "name": "lucide:gamepad-2",
        "label": "Gamepad"
      },
      {
        "name": "lucide:printer",
        "label": "Printer"
      },
      {
        "name": "lucide:speaker",
        "label": "Speaker"
      },
      {
        "name": "lucide:database",
        "label": "Database"
      },
      {
        "name": "lucide:cloud",
        "label": "Cloud"
      },
      {
        "name": "lucide:wifi",
        "label": "Wi-Fi"
      },
      {
        "name": "lucide:bluetooth",
        "label": "Bluetooth"
      },
      {
        "name": "lucide:usb",
        "label": "USB"
      },
      {
        "name": "lucide:folder",
        "label": "Folder"
      },
      {
        "name": "lucide:lock",
        "label": "Lock"
      },
      {
        "name": "lucide:key",
        "label": "Key"
      },
      {
        "name": "lucide:shield",
        "label": "Shield"
      },
      {
        "name": "lucide:paperclip",
        "label": "Paperclip"
      },
      {
        "name": "lucide:bell",
        "label": "Bell"
      },
      {
        "name": "lucide:search",
        "label": "Search"
      },
      {
        "name": "lucide:briefcase",
        "label": "Briefcase"
      },
      {
        "name": "lucide:shopping-cart",
        "label": "Cart"
      },
      {
        "name": "lucide:file",
        "label": "File"
      },
      {
        "name": "lucide:book",
        "label": "Book"
      },
      {
        "name": "lucide:mail",
        "label": "Mail"
      },
      {
        "name": "lucide:user",
        "label": "User"
      },
      {
        "name": "lucide:circle-user",
        "label": "User Circle"
      },
      {
        "name": "lucide:phone",
        "label": "Phone Call"
      },
      {
        "name": "lucide:music",
        "label": "Music"
      },
      {
        "name": "lucide:film",
        "label": "Movie"
      },
      {
        "name": "lucide:upload",
        "label": "Upload"
      },
      {
        "name": "lucide:cloud-upload",
        "label": "Cloud Upload"
      },
      {
        "name": "lucide:share",
        "label": "Share"
      },
      {
        "name": "lucide:arrow-right",
        "label": "Arrow Right"
      },
      {
        "name": "lucide:arrow-left",
        "label": "Arrow Left"
      },
      {
        "name": "lucide:arrow-up",
        "label": "Arrow Up"
      },
      {
        "name": "lucide:arrow-down",
        "label": "Arrow Down"
      },
      {
        "name": "lucide:search",
        "label": "Search"
      },
      {
        "name": "lucide:refresh-ccw",
        "label": "Refresh"
      }
    ],
    "viewAll": {
      "href": "https://lucide.dev/icons/",
      "label": "View All Icons"
    }
  },
  "remix": {
    "description": "Open-source neutral-style system symbols elaborately crafted for designers and developers. All of the icons are free for both personal and commercial use.",
    "sections": [
      {
        "title": "Usage",
        "code": "<i class=\"iconify ri--xxx-line\"></i>",
        "rows": [
          [
            {
              "name": "ri:camera-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:heart-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:star-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:check-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:notification-3-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:cloud-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:user-line",
              "className": "text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Colors",
        "code": "<i class=\"iconify ri--xxx-line text-xx\"></i>",
        "rows": [
          [
            {
              "name": "ri:home-4-line",
              "className": "text-ds-primary text-2xl"
            },
            {
              "name": "ri:settings-3-line",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "ri:calendar-line",
              "className": "text-ds-success text-2xl"
            },
            {
              "name": "ri:message-3-line",
              "className": "text-ds-info text-2xl"
            },
            {
              "name": "ri:flag-line",
              "className": "text-ds-warning text-2xl"
            },
            {
              "name": "ri:folder-line",
              "className": "text-ds-danger text-2xl"
            },
            {
              "name": "ri:global-line",
              "className": "text-ds-hairline text-2xl"
            },
            {
              "name": "ri:key-2-line",
              "className": "text-ds-ink text-2xl"
            },
            {
              "name": "ri:stack-line",
              "className": "text-ds-secondary text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Fill Colors",
        "code": "<i class=\"iconify ri--xxx-fill text-xx\"></i>",
        "rows": [
          [
            {
              "name": "ri:star-fill",
              "className": "text-ds-primary text-2xl"
            },
            {
              "name": "ri:user-fill",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "ri:checkbox-circle-fill",
              "className": "text-ds-success text-2xl"
            },
            {
              "name": "ri:notification-3-fill",
              "className": "text-ds-info text-2xl"
            },
            {
              "name": "ri:alert-fill",
              "className": "text-ds-warning text-2xl"
            },
            {
              "name": "ri:file-text-fill",
              "className": "text-ds-danger text-2xl"
            },
            {
              "name": "ri:tv-fill",
              "className": "text-ds-hairline text-2xl"
            },
            {
              "name": "ri:lock-fill",
              "className": "text-ds-ink text-2xl"
            },
            {
              "name": "ri:database-2-fill",
              "className": "text-ds-secondary text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Sizes",
        "code": "<i class=\"iconify ri--xxxx-line text-xx\"></i>",
        "rows": [
          [
            {
              "name": "ri:phone-line",
              "className": "text-xs"
            },
            {
              "name": "ri:coupon-2-line",
              "className": "text-sm"
            },
            {
              "name": "ri:macbook-line",
              "className": "text-base"
            },
            {
              "name": "ri:tablet-line",
              "className": "text-lg"
            },
            {
              "name": "ri:gamepad-line",
              "className": "text-xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-2xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-3xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-4xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-5xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-6xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-7xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-8xl"
            },
            {
              "name": "ri:timer-line",
              "className": "text-9xl"
            }
          ],
          [
            {
              "name": "ri:timer-line",
              "className": ""
            },
            {
              "name": "ri:timer-line",
              "className": "size-3.25"
            },
            {
              "name": "ri:timer-line",
              "className": "size-3.75"
            },
            {
              "name": "ri:timer-line",
              "className": "text-base"
            },
            {
              "name": "ri:timer-line",
              "className": "text-lg"
            },
            {
              "name": "ri:timer-line",
              "className": "size-6"
            },
            {
              "name": "ri:timer-line",
              "className": "size-8"
            },
            {
              "name": "ri:timer-line",
              "className": "size-9"
            },
            {
              "name": "ri:timer-line",
              "className": "size-10.5"
            },
            {
              "name": "ri:timer-line",
              "className": "size-15"
            }
          ]
        ]
      }
    ],
    "tiles": [
      {
        "name": "ri:phone-line",
        "label": "Phone"
      },
      {
        "name": "ri:percent-line",
        "label": "Discount"
      },
      {
        "name": "ri:headphone-line",
        "label": "Headphones"
      },
      {
        "name": "ri:camera-line",
        "label": "Camera"
      },
      {
        "name": "ri:mic-line",
        "label": "Microphone"
      },
      {
        "name": "ri:gamepad-line",
        "label": "Gamepad"
      },
      {
        "name": "ri:printer-line",
        "label": "Printer"
      },
      {
        "name": "ri:database-2-line",
        "label": "Database"
      },
      {
        "name": "ri:cloud-line",
        "label": "Cloud"
      },
      {
        "name": "ri:wifi-line",
        "label": "Wi-Fi"
      },
      {
        "name": "ri:lock-line",
        "label": "Lock"
      },
      {
        "name": "ri:key-2-line",
        "label": "Key"
      },
      {
        "name": "ri:shield-line",
        "label": "Shield"
      },
      {
        "name": "ri:mail-line",
        "label": "Mail"
      },
      {
        "name": "ri:user-3-line",
        "label": "User"
      },
      {
        "name": "ri:group-line",
        "label": "Users"
      },
      {
        "name": "ri:shopping-cart-line",
        "label": "Cart"
      },
      {
        "name": "ri:briefcase-line",
        "label": "Briefcase"
      },
      {
        "name": "ri:file-text-line",
        "label": "File"
      },
      {
        "name": "ri:book-2-line",
        "label": "Book"
      },
      {
        "name": "ri:search-line",
        "label": "Search"
      },
      {
        "name": "ri:bell-line",
        "label": "Notification"
      },
      {
        "name": "ri:settings-3-line",
        "label": "Settings"
      },
      {
        "name": "ri:calendar-line",
        "label": "Calendar"
      },
      {
        "name": "ri:flag-line",
        "label": "Flag"
      },
      {
        "name": "ri:camera-line",
        "label": "Camera"
      },
      {
        "name": "ri:music-2-line",
        "label": "Music"
      },
      {
        "name": "ri:movie-line",
        "label": "Movie"
      },
      {
        "name": "ri:upload-line",
        "label": "Upload"
      },
      {
        "name": "ri:download-line",
        "label": "Download"
      },
      {
        "name": "ri:facebook-circle-line",
        "label": "Facebook"
      },
      {
        "name": "ri:twitter-x-line",
        "label": "Twitter X"
      },
      {
        "name": "ri:instagram-line",
        "label": "Instagram"
      },
      {
        "name": "ri:linkedin-box-line",
        "label": "LinkedIn"
      },
      {
        "name": "ri:github-line",
        "label": "GitHub"
      },
      {
        "name": "ri:youtube-line",
        "label": "YouTube"
      },
      {
        "name": "ri:map-pin-line",
        "label": "Location"
      },
      {
        "name": "ri:send-plane-line",
        "label": "Send"
      },
      {
        "name": "ri:chat-3-line",
        "label": "Chat"
      },
      {
        "name": "ri:thumb-up-line",
        "label": "Like"
      },
      {
        "name": "ri:error-warning-line",
        "label": "Warning"
      },
      {
        "name": "ri:check-double-line",
        "label": "Done"
      }
    ],
    "viewAll": {
      "href": "https://remixicon.com/",
      "label": "View All Icons"
    }
  },
  "solar": {
    "description": "Solar Duotone Solid is a bold, modern SVG icon set with a filled dual-tone style. Free for personal and commercial use.",
    "sections": [
      {
        "title": "Usage",
        "code": "<i class=\"iconify solar--bold-duotone\"></i>",
        "rows": [
          [
            {
              "name": "solar:camera-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:heart-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:star-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:check-circle-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:bell-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:cloud-bold-duotone",
              "className": "text-2xl"
            },
            {
              "name": "solar:user-bold-duotone",
              "className": "text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Colors",
        "code": "<i class=\"iconify solar--bold-duotone text-xx\"></i>",
        "rows": [
          [
            {
              "name": "solar:home-bold-duotone",
              "className": "text-ds-primary text-2xl"
            },
            {
              "name": "solar:settings-bold-duotone",
              "className": "text-ds-secondary text-2xl"
            },
            {
              "name": "solar:calendar-bold-duotone",
              "className": "text-ds-success text-2xl"
            },
            {
              "name": "solar:chat-round-dots-bold-duotone",
              "className": "text-ds-info text-2xl"
            },
            {
              "name": "solar:flag-bold-duotone",
              "className": "text-ds-warning text-2xl"
            },
            {
              "name": "solar:folder-bold-duotone",
              "className": "text-ds-danger text-2xl"
            },
            {
              "name": "solar:adhesive-plaster-bold-duotone",
              "className": "text-ds-hairline text-2xl"
            },
            {
              "name": "solar:key-bold-duotone",
              "className": "text-ds-ink text-2xl"
            },
            {
              "name": "solar:layers-bold-duotone",
              "className": "text-ds-secondary text-2xl"
            }
          ]
        ]
      },
      {
        "title": "Sizes",
        "code": "<i class=\"iconify solar--xxxx-bold-duotone text-xx\"></i>",
        "rows": [
          [
            {
              "name": "solar:phone-bold-duotone",
              "className": "size-9"
            },
            {
              "name": "solar:tag-price-bold-duotone",
              "className": "size-7.5"
            },
            {
              "name": "solar:laptop-2-bold-duotone",
              "className": "size-5"
            },
            {
              "name": "solar:tablet-bold-duotone",
              "className": "size-3.25"
            },
            {
              "name": "solar:gamepad-bold-duotone",
              "className": "text-sm"
            },
            {
              "name": "solar:alarm-bold-duotone",
              "className": "size-2.75"
            }
          ],
          [
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-3"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-3.25"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-3.75"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "text-lg"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-5"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-6"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-7.5"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-9"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-10"
            },
            {
              "name": "solar:watch-square-bold-duotone",
              "className": "size-15"
            }
          ]
        ]
      }
    ],
    "tiles": [
      {
        "name": "solar:phone-bold-duotone",
        "label": "Phone"
      },
      {
        "name": "solar:camera-bold-duotone",
        "label": "Camera"
      },
      {
        "name": "solar:microphone-2-bold-duotone",
        "label": "Microphone"
      },
      {
        "name": "solar:gamepad-bold-duotone",
        "label": "Gamepad"
      },
      {
        "name": "solar:printer-bold-duotone",
        "label": "Printer"
      },
      {
        "name": "solar:database-bold-duotone",
        "label": "Database"
      },
      {
        "name": "solar:cloud-bold-duotone",
        "label": "Cloud"
      },
      {
        "name": "solar:lock-keyhole-bold-duotone",
        "label": "Lock"
      },
      {
        "name": "solar:key-bold-duotone",
        "label": "Key"
      },
      {
        "name": "solar:shield-check-bold-duotone",
        "label": "Shield"
      },
      {
        "name": "solar:letter-bold-duotone",
        "label": "Mail"
      },
      {
        "name": "solar:chat-round-dots-bold-duotone",
        "label": "Chat"
      },
      {
        "name": "solar:like-bold-duotone",
        "label": "Like"
      },
      {
        "name": "solar:star-bold-duotone",
        "label": "Star"
      },
      {
        "name": "solar:map-point-bold-duotone",
        "label": "Location"
      },
      {
        "name": "solar:compass-bold-duotone",
        "label": "Compass"
      },
      {
        "name": "solar:map-bold-duotone",
        "label": "Map"
      },
      {
        "name": "solar:home-bold-duotone",
        "label": "Home"
      },
      {
        "name": "solar:user-bold-duotone",
        "label": "User"
      },
      {
        "name": "solar:users-group-rounded-bold-duotone",
        "label": "Users"
      },
      {
        "name": "solar:settings-bold-duotone",
        "label": "Settings"
      },
      {
        "name": "solar:calendar-bold-duotone",
        "label": "Calendar"
      },
      {
        "name": "solar:bell-bold-duotone",
        "label": "Notification"
      },
      {
        "name": "solar:lock-keyhole-bold-duotone",
        "label": "Lock"
      },
      {
        "name": "solar:key-bold-duotone",
        "label": "Key"
      },
      {
        "name": "solar:shield-user-bold-duotone",
        "label": "Security"
      },
      {
        "name": "solar:chart-bold-duotone",
        "label": "Chart"
      },
      {
        "name": "solar:wallet-bold-duotone",
        "label": "Wallet"
      },
      {
        "name": "solar:document-bold-duotone",
        "label": "Document"
      },
      {
        "name": "solar:folder-bold-duotone",
        "label": "Folder"
      },
      {
        "name": "solar:play-circle-bold-duotone",
        "label": "Play"
      },
      {
        "name": "solar:pause-circle-bold-duotone",
        "label": "Pause"
      },
      {
        "name": "solar:stop-circle-bold-duotone",
        "label": "Stop"
      },
      {
        "name": "solar:upload-minimalistic-bold-duotone",
        "label": "Upload"
      },
      {
        "name": "solar:bluetooth-bold-duotone",
        "label": "Bluetooth"
      },
      {
        "name": "solar:battery-charge-bold-duotone",
        "label": "Battery"
      },
      {
        "name": "solar:sun-2-bold-duotone",
        "label": "Light"
      },
      {
        "name": "solar:moon-bold-duotone",
        "label": "Dark"
      },
      {
        "name": "solar:bookmark-bold-duotone",
        "label": "Bookmark"
      },
      {
        "name": "solar:chat-dots-bold-duotone",
        "label": "Message"
      },
      {
        "name": "solar:settings-minimalistic-bold-duotone",
        "label": "Settings"
      },
      {
        "name": "solar:folder-open-bold-duotone",
        "label": "Folder Open"
      }
    ],
    "viewAll": {
      "href": "https://icon-sets.iconify.design/solar/?suffixes=Bold+Duotone",
      "label": "View All Icons"
    }
  }
};
