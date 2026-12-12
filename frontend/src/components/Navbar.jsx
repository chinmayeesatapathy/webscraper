import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/auth";

// Theme (matches Home.css "Bistro Ledger")
const INK = "#1b1917";
const INK_SOFT = "rgba(27, 25, 23, 0.74)";
const PAPER = "rgba(245, 239, 228, 0.94)";
const PAPER_SOLID = "#f5efe4";
const SURFACE = "#fcfaf5";
const SURFACE_ALT = "#ede4d3";
const TERRACOTTA = "#c84b31";
const TERRACOTTA_DARK = "#a63821";
const FOREST = "#245943";
const FOREST_SOFT = "rgba(36, 89, 67, 0.12)";

const MOBILE_QUERY = "(max-width: 760px)";

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 20,
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 72,
    margin: 0,
    padding: "12px max(24px, calc((100% - 1120px) / 2))",
    background: PAPER,
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    borderBottom: `1.5px solid ${INK}`,
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  },

  brand: {
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
    color: INK,
    fontFamily: '"Fraunces", Georgia, serif',
    fontSize: "clamp(16px, 4vw, 21px)",
    fontWeight: 600,
    letterSpacing: "-0.025em",
    textDecoration: "none",
  },

  brandText: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  brandIcon: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 38,
    height: 38,
    borderRadius: 8,
    background: TERRACOTTA,
    border: `1.5px solid ${INK}`,
    boxShadow: `2.5px 2.5px 0 ${INK}`,
    color: SURFACE,
    transition: "transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease",
  },

  links: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
  },

  link: {
    padding: "7px 14px",
    borderRadius: 6,
    border: "1.5px solid transparent",
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease",
  },

  register: {
    padding: "8px 18px",
    borderRadius: 7,
    border: `1.5px solid ${INK}`,
    boxShadow: `2.5px 2.5px 0 ${INK}`,
    background: TERRACOTTA,
    color: SURFACE,
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background-color 0.15s ease, transform 0.12s ease",
  },

  user: {
    padding: "5px 10px",
    borderRadius: 4,
    background: SURFACE_ALT,
    border: "1px solid rgba(27, 25, 23, 0.2)",
    color: INK,
    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    fontSize: 12,
    fontWeight: 500,
  },

  logout: {
    padding: "7px 15px",
    borderRadius: 6,
    border: `1.5px solid ${INK}`,
    background: SURFACE,
    color: INK,
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.15s ease, color 0.15s ease",
  },

  // Mobile styles
  navMobile: {
    minHeight: 64,
    padding: "10px 16px",
  },

  menuButton: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 42,
    height: 42,
    padding: 0,
    borderRadius: 8,
    border: `1.5px solid ${INK}`,
    boxShadow: `2px 2px 0 ${INK}`,
    background: SURFACE,
    color: INK,
    cursor: "pointer",
  },

  menu: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: 8,
    padding: 16,
    background: PAPER_SOLID,
    borderBottom: `1.5px solid ${INK}`,
    boxShadow: "0 16px 24px -12px rgba(27, 25, 23, 0.28)",
  },

  linkMobile: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    fontSize: 15,
  },

  registerMobile: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 16px",
    fontSize: 15,
    textAlign: "center",
    marginTop: 4,
  },

  userMobile: {
    alignSelf: "flex-start",
    padding: "6px 10px",
    fontSize: 12,
    marginTop: 4,
  },

  logoutMobile: {
    width: "100%",
    padding: "12px 16px",
    fontSize: 15,
    marginTop: 4,
  },
};

// =================================
// LINK STYLING
// =================================

function linkStyle(isActive, isHovered, mobile) {
  const base = mobile
    ? { ...styles.link, ...styles.linkMobile }
    : styles.link;

  if (isActive) {
    return {
      ...base,
      background: FOREST_SOFT,
      borderColor: FOREST,
      color: FOREST,
    };
  }

  return {
    ...base,
    background: isHovered ? SURFACE_ALT : "transparent",
    borderColor: isHovered ? "rgba(27, 25, 23, 0.22)" : "transparent",
    color: isHovered ? INK : INK_SOFT,
  };
}

// =================================
// MOBILE DETECTION HOOK
// =================================

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia(MOBILE_QUERY).matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;

    const media = window.matchMedia(MOBILE_QUERY);

    const update = (event) => {
      setIsMobile(event.matches);
    };

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return isMobile;
}

// =================================
// BRAND & MENU ICONS
// =================================

function BistroClocheIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Cloche handle */}
      <path d="M12 5V3" />
      <path d="M10 3h4" />
      {/* Cloche dome */}
      <path d="M4 16a8 8 0 0 1 16 0" />
      {/* Serving tray base */}
      <path d="M2.5 16h19" />
      <path d="M5 19h14" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

// =================================
// NAVBAR COMPONENT
// =================================

export default function Navbar() {
  const [hovered, setHovered] = useState("");
  const [brandHover, setBrandHover] = useState(false);
  const [open, setOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 761px)");

    const handleDesktopChange = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  // After navigating to Home from another page, scroll to the About section
  useEffect(() => {
    if (location.pathname !== "/" || location.state?.scrollTo !== "about") {
      return;
    }

    const timer = setTimeout(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

      // clear the state so a refresh doesn't scroll again
      navigate("/", { replace: true, state: null });
    }, 100);

    return () => clearTimeout(timer);
  }, [location, navigate]);

  // Close menu
  const closeMenu = () => {
    setOpen(false);
  };

  // About link: works from any page
  function handleAbout(event) {
    event.preventDefault();
    closeMenu();

    if (location.pathname === "/") {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: "about" } });
    }
  }

  // Hover effects
  const hoverProps = (name) => ({
    onMouseEnter: () => setHovered(name),
    onMouseLeave: () => setHovered(""),
    onFocus: () => setHovered(name),
    onBlur: () => setHovered(""),
  });

  // Logout
  function handleLogout() {
    logout();
    closeMenu();
    navigate("/login");
  }

  // Responsive styles
  const navStyle = isMobile
    ? { ...styles.nav, ...styles.navMobile }
    : styles.nav;

  const linksStyle = isMobile ? styles.menu : styles.links;

  const showLinks = !isMobile || open;

  // =================================
  // RENDER
  // =================================

  return (
    <nav className="navbar" style={navStyle}>
      {/* BRAND */}
      <NavLink
        to="/"
        className="brand"
        style={styles.brand}
        onClick={closeMenu}
        onMouseEnter={() => setBrandHover(true)}
        onMouseLeave={() => setBrandHover(false)}
      >
        <span
          className="brand-icon"
          style={{
            ...styles.brandIcon,
            background: brandHover ? FOREST : TERRACOTTA,
            transform: brandHover ? "translate(-1px, -1px)" : "none",
            boxShadow: brandHover
              ? `3.5px 3.5px 0 ${INK}`
              : `2.5px 2.5px 0 ${INK}`,
          }}
        >
          <BistroClocheIcon />
        </span>

        <span style={styles.brandText}>RestaurantWebScraper</span>
      </NavLink>

      {/* MOBILE MENU BUTTON */}
      {isMobile && (
        <button
          type="button"
          style={styles.menuButton}
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <MenuIcon open={open} />
        </button>
      )}

      {/* NAVIGATION LINKS */}
      {showLinks && (
        <div className="nav-links" style={linksStyle}>
          {/* HOME */}
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            style={({ isActive }) =>
              linkStyle(isActive, hovered === "home", isMobile)
            }
            {...hoverProps("home")}
          >
            Home
          </NavLink>

          {/* HISTORY */}
          {isAuthenticated && (
            <NavLink
              to="/history"
              onClick={closeMenu}
              style={({ isActive }) =>
                linkStyle(isActive, hovered === "history", isMobile)
              }
              {...hoverProps("history")}
            >
              History
            </NavLink>
          )}

          {/* ABOUT */}
          <a
            href="/#about"
            onClick={handleAbout}
            style={linkStyle(false, hovered === "about", isMobile)}
            {...hoverProps("about")}
          >
            About
          </a>

          {/* AUTHENTICATION LINKS */}
          {!isAuthenticated ? (
            <>
              {/* LOGIN */}
              <Link
                to="/login"
                onClick={closeMenu}
                style={linkStyle(false, hovered === "login", isMobile)}
                {...hoverProps("login")}
              >
                Login
              </Link>

              {/* REGISTER */}
              <Link
                to="/register"
                onClick={closeMenu}
                style={{
                  ...(isMobile
                    ? { ...styles.register, ...styles.registerMobile }
                    : styles.register),
                  background:
                    hovered === "register" ? TERRACOTTA_DARK : TERRACOTTA,
                }}
                {...hoverProps("register")}
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {/* USER */}
              <span
                style={
                  isMobile
                    ? {
                        ...styles.user,
                        ...styles.userMobile,
                      }
                    : styles.user
                }
              >
                Hi, {user?.name || "User"}
              </span>

              {/* LOGOUT */}
              <button
                type="button"
                style={{
                  ...(isMobile
                    ? { ...styles.logout, ...styles.logoutMobile }
                    : styles.logout),
                  background: hovered === "logout" ? SURFACE_ALT : SURFACE,
                }}
                onClick={handleLogout}
                {...hoverProps("logout")}
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}