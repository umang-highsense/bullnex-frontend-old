// src/components/AppSidebar.tsx
import { useCallback, useEffect, useRef, useState } from "react";
import { FaChartLine, FaFileAlt, FaChartBar, FaUser } from "react-icons/fa";
import { LuSlidersHorizontal } from "react-icons/lu";
import { RiAdminFill } from "react-icons/ri";
import { BsBank } from "react-icons/bs";
import { IoMdSettings } from "react-icons/io";
import { ChevronDownIcon, GridIcon, HorizontaLDots } from "../icons";
import { useSidebar } from "../context/SidebarContext";
import { IoReceipt } from "react-icons/io5";
import { hasPermission } from "../utils/permissions";
import { useAppSelector } from "../store/hooks";
import { Link, useLocation } from "react-router";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: {
    name: string;
    path: string;
    pro?: boolean;
    new?: boolean;
    requiredPermission?: string;
  }[];
  hideFor?: string[];
  requiredPermission?: string;
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/",
    requiredPermission: "dashboard_views",
  },
  {
    icon: <FaChartLine />,
    name: "Market Watch",
    path: "/market-watch",
    hideFor: ["master", "broker", "client"],
    requiredPermission: "Market_watch",
  },
  {
    name: "Position Report",
    icon: <FaFileAlt />,
    path: "/position-report",
    hideFor: ["broker"],
    requiredPermission: "positionreport_view",
  },
  {
    name: "Trades",
    icon: <FaChartBar />,
    hideFor: ["client"],
    requiredPermission: "trading_access",
    subItems: [
      {
        name: "Trades",
        path: "/trades",
        requiredPermission: "trading_access",
      },
      {
        name: "Margin Management",
        path: "/marginmanagement",
        requiredPermission: "trading_access",
      },
      {
        name: "Manual Trading",
        path: "/manualtrading",
        requiredPermission: "trading_access",
      },
      {
        name: "Bulk Trading",
        path: "/bulk-trading",
        requiredPermission: "trading_access",
      },
      // {
      //   name:"chart",
      //   path: "/chart",
      //   requiredPermission: "trading_access"

      // },
    ],
  },
  {
    name: "User",
    icon: <FaUser />,
    requiredPermission: "user_customer",
    subItems: [
      {
        name: "All User",
        path: "/admin_side_user",
        requiredPermission: "user_customer",
      },
      {
        name: "Customer",
        path: "/customer",
        requiredPermission: "user_customer",
      },
      {
        name: "Sub Admin",
        path: "/sub_admin",
        requiredPermission: "user_edit",
      },
      {
        name: "Super Master",
        path: "/sub_master",
        requiredPermission: "user_edit",
      },
      {
        name: "Master",
        path: "/master",
        requiredPermission: "user_edit",
      },
      {
        name: "Dealer",
        path: "/dealer",
        requiredPermission: "user_edit",
      },
      {
        name: "Broker",
        path: "/broker",
        requiredPermission: "user_edit",
      },
      {
        name: "Create Account",
        path: "/createaccount",
        requiredPermission: "user_edit",
      },
    ],
  },
  {
    name: "Log",
    icon: <LuSlidersHorizontal />,
    requiredPermission: "logs_view",
    subItems: [
      {
        name: "Trade Logs",
        path: "/logs",
        requiredPermission: "logs_view",
      },
      {
        name: "User Edit Logs",
        path: "/usereditlogs",
        requiredPermission: "user_edit",
      },
      {
        name: "Operator User Log",
        path: "/operator_user",
        requiredPermission: "logs_view",
      },
      {
        name: "Ledger Log",
        path: "/ledger",
        requiredPermission: "financials_view",
      },
      {
        name: "Rejection Logs",
        path: "/rejectionlogs",
        requiredPermission: "logs_view",
      },
      {
        name: "Auto Square Off List",
        path: "/auto-square-off-list",
        requiredPermission: "logs_view",
      },
      {
        name: "Mode Log",
        path: "/mode",
        requiredPermission: "logs_view",
      },
    ],
  },
  {
    name: "Financials",
    icon: <BsBank />,
    requiredPermission: "financials_view",
    subItems: [
      {
        name: "Cash Book",
        path: "/add-cash-book",
        requiredPermission: "financials_view",
      },
      {
        name: "Cash and Deposit Entry",
        path: "/cash-and-deposit-entry",
        requiredPermission: "financials_view",
      },
      {
        name: "Jv",
        path: "/jv",
        requiredPermission: "financials_view",
      },
      {
        name: "Jv Broker",
        path: "/jv-broker",
        requiredPermission: "financials_view",
      },
    ],
  },
  {
    name: "Settings",
    icon: <IoMdSettings />,
    requiredPermission: "settings_view",
    subItems: [
      {
        name: "Add Expiry",
        path: "/add-expiry",
        requiredPermission: "settings_view",
      },
      {
        name: "Add Valan",
        path: "/add-valan",
        requiredPermission: "settings_view",
      },
      {
        name: "Role",
        path: "/role",
        requiredPermission: "settings_view",
      },
      // {
      //   name: "Add Role",
      //   path: "/add-role",
      //   requiredPermission: "settings_view",
      // },
      {
        name: "Script List",
        path: "/script-list",
        requiredPermission: "settings_view",
      },
      {
        name: "Broker Refresh",
        path: "/broker-refresh",
        requiredPermission: "settings_view",
      },
      {
        name: "Banned and Blocked Script",
        path: "/banned-and-blocked-script",
        requiredPermission: "settings_view",
      },
      {
        name: "Add Notification Marquee",
        path: "/add-notification-marquee",
        requiredPermission: "settings_view",
      },
      {
        name: "All User Stop Trading",
        path: "/all-user-stop-trading",
        requiredPermission: "settings_view",
      },
      {
        name: "Set NOPT Strike Range",
        path: "/set-nopt-strike-range",
        requiredPermission: "settings_view",
      },
      {
        name: "Allow Block Script",
        path: "/allow-block-script",
        requiredPermission: "settings_view",
      },
    ],
  },
  {
    name: "Reports",
    icon: <IoReceipt />,
    requiredPermission: "reports_view",
    subItems: [
      {
        name: "Admin Side Client Overall Report",
        path: "/admin-side-client-overall-report",
        requiredPermission: "reports_view",
      },
      {
        name: "All Reports",
        path: "/all-reports",
        requiredPermission: "reports_view",
      },
      {
        name: "Ledger Reports",
        path: "/ledger-reports",
        requiredPermission: "financials_view",
      },
      {
        name: "Trial Balance Reports",
        path: "/trial-balance-reports",
        requiredPermission: "financials_view",
      },
      {
        name: "Client Cr Dr Reports",
        path: "/client-cr-dr-reports",
        requiredPermission: "financials_view",
      },
      {
        name: "No Trade Place",
        path: "/no-trade-place",
        requiredPermission: "reports_view",
      },
      {
        name: "Mismatch Reports",
        path: "/mismatch-reports",
        requiredPermission: "reports_view",
      },
    ],
  },
  {
    name: "Admin Side",
    icon: <RiAdminFill />,
    requiredPermission: "adminside_view",
    subItems: [
      {
        name: "Add Holiday",
        path: "/add-holiday",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Lot Qty",
        path: "/set-master-wise-lot-qty",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Holiday Form",
        path: "/set-holiday-form",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Holiday Time",
        path: "/set-holiday-time",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Holiday Sagment",
        path: "/set-holiday-sagment",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Lot Qty Data",
        path: "/set-master-wise-lot-qty-data",
        requiredPermission: "adminside_view",
      },
      {
        name: "Set Master Wise Lot Qty Approved",
        path: "/set-master-wise-lot-qty-approved",
        requiredPermission: "adminside_view",
      },
    ],
  },
];

const othersItems: NavItem[] = [
  // {
  //   icon: <PlugInIcon />,
  //   name: "Authentication",
  //   subItems: [
  //     { name: "Sign In", path: "/signin", pro: false },
  //     { name: "Sign Up", path: "/signup", pro: false },
  //   ],
  // },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();
  const { role } = useAppSelector((state) => state.auth);
  const storedPermissions = localStorage.getItem("permissions");
  let permissions: any[] = [];
  try {
    const parsed = storedPermissions ? JSON.parse(storedPermissions) : [];
    permissions = Array.isArray(parsed) ? parsed : [];
  } catch {
    permissions = [];
  }
  const can = (perm: string) => hasPermission(permissions, perm, role);
  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    let submenuMatched = false;
    ["main", "others"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : othersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "others",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive]);

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: "main" | "others") => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => {
        // Skip rendering if the nav item has hideFor and user's role is in hideFor
        if (nav.hideFor?.includes(role || "")) return null;

        // Check if user has permission for this nav item
        if (nav.requiredPermission && !can(nav.requiredPermission)) {
          return null;
        }

        // For items with subItems, filter based on permissions
        if (nav.subItems) {
          const filteredSubItems = nav.subItems.filter((subItem) => {
            if (subItem.requiredPermission) {
              return can(subItem.requiredPermission);
            }
            return true;
          });

          // Don't render the parent if no subItems are visible
          if (filteredSubItems.length === 0) return null;

          return (
            <li key={nav.name}>
              <button
                onClick={() => handleSubmenuToggle(index, menuType)}
                className={`menu-item group ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-active"
                    : "menu-item-inactive"
                } cursor-pointer ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "lg:justify-start"
                }`}
              >
                <span
                  className={`menu-item-icon-size  ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
                {(isExpanded || isHovered || isMobileOpen) && (
                  <ChevronDownIcon
                    className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                      openSubmenu?.type === menuType &&
                      openSubmenu?.index === index
                        ? "rotate-180 text-brand-500"
                        : ""
                    }`}
                  />
                )}
              </button>

              {(isExpanded || isHovered || isMobileOpen) && (
                <div
                  ref={(el) => {
                    subMenuRefs.current[`${menuType}-${index}`] = el;
                  }}
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    height:
                      openSubmenu?.type === menuType &&
                      openSubmenu?.index === index
                        ? `${subMenuHeight[`${menuType}-${index}`]}px`
                        : "0px",
                  }}
                >
                  <ul className="mt-2 space-y-1 ml-9">
                    {filteredSubItems.map((subItem) => (
                      <li key={subItem.name}>
                        <Link
                          to={subItem.path}
                          className={`menu-dropdown-item ${
                            isActive(subItem.path)
                              ? "menu-dropdown-item-active"
                              : "menu-dropdown-item-inactive"
                          }`}
                        >
                          {subItem.name}
                          <span className="flex items-center gap-1 ml-auto">
                            {subItem.new && (
                              <span
                                className={`ml-auto ${
                                  isActive(subItem.path)
                                    ? "menu-dropdown-badge-active"
                                    : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge`}
                              >
                                new
                              </span>
                            )}
                            {subItem.pro && (
                              <span
                                className={`ml-auto ${
                                  isActive(subItem.path)
                                    ? "menu-dropdown-badge-active"
                                    : "menu-dropdown-badge-inactive"
                                } menu-dropdown-badge`}
                              >
                                pro
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        }

        // Render regular items
        return (
          <li key={nav.name}>
            {nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-[rgb(5,5,6)] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              {/* <img
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              /> */}
              <label htmlFor="" className="text-2xl font-bold text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug">BULLNEX</label>
            </>
          ) : (
            <img
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
            <div className="">
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(othersItems, "others")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
