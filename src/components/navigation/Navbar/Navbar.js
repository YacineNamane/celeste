"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import { navigationItems } from "@/data/navigation";
import NavigationCurtain from "../NavigationCurtain/NavigationCurtain";
import NavigationOverlay from "../NavigationOverlay/NavigationOverlay";
import NavigationCloseButton from "../NavigationCloseButton/NavigationCloseButton";

import styles from "./Navbar.module.css";

const INTRO_EVENT = "celeste:intro-state";
const SESSION_KEY = "celeste-intro-played";

const navTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1],
};

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [activePanel, setActivePanel] = useState(null);
  const [panelPosition, setPanelPosition] = useState(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isIntroVisible, setIsIntroVisible] = useState(isHomePage);
  const [navColor, setNavColor] = useState("#f8f6f1");

  const selectedItem = navigationItems.find((item) => item.id === activePanel);

  useLayoutEffect(() => {
    const alreadyPlayed = sessionStorage.getItem(SESSION_KEY);

    setIsIntroVisible(isHomePage && !alreadyPlayed);

    function handleIntroState(event) {
      setIsIntroVisible(Boolean(event.detail?.visible));
    }

    window.addEventListener(INTRO_EVENT, handleIntroState);

    return () => {
      window.removeEventListener(INTRO_EVENT, handleIntroState);
    };
  }, [isHomePage]);

  useEffect(() => {
    const hero = document.querySelector("[data-nav-theme]");

    if (!hero) {
      setNavColor("#f8f6f1");
      return;
    }

    function updateTheme() {
      const theme = hero.dataset.navTheme;

      setNavColor(theme === "dark" ? "#24231f" : "#f8f6f1");
    }

    updateTheme();

    const observer = new MutationObserver(updateTheme);

    observer.observe(hero, {
      attributes: true,
      attributeFilter: ["data-nav-theme"],
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isHomePage) {
      setIsCompact(false);
      setIsMenuOpen(false);
      return;
    }

    function updateNavigation() {
      const compact = window.scrollY >= window.innerHeight;

      setIsCompact(compact);

      if (!compact) {
        setIsMenuOpen(false);
      }
    }

    updateNavigation();

    window.addEventListener("scroll", updateNavigation, {
      passive: true,
    });

    window.addEventListener("resize", updateNavigation);

    return () => {
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, [isHomePage]);

  function handleNavigation(item, event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth <= 640;

    const panelLeft = isMobile ? 0 : rect.left;
    const panelWidth = viewportWidth - panelLeft;

    const closeSize = 46;
    const closeGap = 16;

    setPanelPosition({
      left: panelLeft,
      width: panelWidth,
      closeLeft: panelLeft - closeSize - closeGap,
      mobile: isMobile,
    });

    setActivePanel(item.id);
  }

  function closeNavigation() {
    setActivePanel(null);
  }

  function toggleMenu() {
    setIsMenuOpen((current) => !current);
  }

  const headerClasses = [
    styles.header,
    isHomePage ? styles.headerOnHero : "",
    isCompact ? styles.headerCompact : "",
    isIntroVisible ? styles.headerHidden : "",
  ]
    .filter(Boolean)
    .join(" ");

  const linksVisible = !isCompact || isMenuOpen;

  return (
    <>
      <header className={headerClasses} style={{ "--nav-color": navColor }}>
        <Link href="/" className={styles.logo}>
          <img src="/images/Logo.png" alt="" className={styles.logoMark} />
          <span>CÉLESTE</span>
        </Link>

        <nav
          className={styles.nav}
          aria-label="Navigation principale"
          aria-hidden={!linksVisible}
        >
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              className={styles.navLink}
              aria-expanded={activePanel === item.id}
              tabIndex={linksVisible ? 0 : -1}
              onClick={(event) => handleNavigation(item, event)}
              initial={false}
              animate={
                linksVisible
                  ? {
                      opacity: 1,
                      x: 0,
                      pointerEvents: "auto",
                    }
                  : {
                      opacity: 0,
                      x: 90,
                      pointerEvents: "none",
                    }
              }
              transition={{
                ...navTransition,
                delay: linksVisible
                  ? index * 0.045
                  : (navigationItems.length - index - 1) * 0.035,
              }}
            >
              {item.id === "search" ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="m15.6 15.6 4.1 4.1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                item.label
              )}
            </motion.button>
          ))}
        </nav>

        <AnimatePresence>
          {isCompact && (
            <motion.button
              key="menu-toggle"
              type="button"
              className={styles.menuToggle}
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMenuOpen}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={navTransition}
            >
              <motion.span
                className={styles.menuBar}
                animate={
                  isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }
                }
                transition={navTransition}
              />

              <motion.span
                className={styles.menuBar}
                animate={{
                  opacity: isMenuOpen ? 0 : 1,
                  scaleX: isMenuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
              />

              <motion.span
                className={styles.menuBar}
                animate={
                  isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
                }
                transition={navTransition}
              />
            </motion.button>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {selectedItem && panelPosition && (
          <>
            <NavigationOverlay
              key="navigation-overlay"
              color={selectedItem.overlayColor}
              onClose={closeNavigation}
            />

            <NavigationCurtain
              key="navigation-curtain"
              item={selectedItem}
              position={panelPosition}
              onNavigate={closeNavigation}
            />

            {!panelPosition.mobile && (
              <NavigationCloseButton
                key="navigation-close"
                position={panelPosition}
                onClose={closeNavigation}
              />
            )}
          </>
        )}
      </AnimatePresence>
    </>
  );
}
