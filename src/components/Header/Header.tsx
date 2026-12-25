"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import en from "@/i18n/en";
import uk from "@/i18n/uk";
import type { Locale } from "@/i18n/types";
import css from "./Header.module.css";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const translations = locale === "uk" ? uk : en;

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (theme: "light" | "dark") => {
      document.documentElement.dataset.theme = theme;
    };

    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    } else {
      applyTheme(mediaQuery.matches ? "dark" : "light");
    }

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem("theme")) return;

      applyTheme(event.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
  };

  const switchLocale = () => {
    const nextLocale: Locale = locale === "en" ? "uk" : "en";

    const nextPath = pathname.replace(/^\/(en|uk)(?=\/|$)/, `/${nextLocale}`);

    router.push(`${nextPath}${window.location.search}${window.location.hash}`);

    closeMenu();
  };

  return (
    <header className={css.header}>
      {isMenuOpen && (
        <button
          type="button"
          className={css.overlay}
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}

      <div className={`${css.container} container`}>
        <Link
          href={`/${locale}`}
          className={css.logo}
          aria-label="Home"
          onClick={closeMenu}
        >
          {translations.name}
        </Link>

        <div className={css.controls}>
          <button
            type="button"
            className={css.languageToggle}
            aria-label={
              locale === "en" ? "Switch to Ukrainian" : "Switch to English"
            }
            onClick={switchLocale}
          >
            {locale === "en" ? "UK" : "EN"}
          </button>

          <button
            type="button"
            className={css.themeToggle}
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            <svg className={css.sunIcon} aria-hidden="true">
              <use href="/icons.svg#icon-sun" />
            </svg>

            <svg className={css.moonIcon} aria-hidden="true">
              <use href="/icons.svg#icon-moon" />
            </svg>
          </button>

          <Link href={`/${locale}#contact`} className={css.desktopContact}>
            {translations.navigation.letsTalk}
          </Link>

          <button
            type="button"
            className={css.menuToggle}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <svg width="24" height="24" aria-hidden="true">
              <use href="/icons.svg#icon-menu" />
            </svg>
          </button>
        </div>

        <nav
          id="main-navigation"
          className={`${css.navigation} ${
            isMenuOpen ? css.navigationOpen : ""
          }`}
          aria-label="Main navigation"
        >
          <button
            type="button"
            className={css.closeMenu}
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <svg width="24" height="24" aria-hidden="true">
              <use href="/icons.svg#icon-close" />
            </svg>
          </button>

          <Link href={`/${locale}#home`} onClick={closeMenu}>
            {translations.navigation.home}
          </Link>

          <Link href={`/${locale}#about`} onClick={closeMenu}>
            {translations.navigation.about}
          </Link>

          <Link href={`/${locale}#projects`} onClick={closeMenu}>
            {translations.navigation.projects}
          </Link>

          <Link
            href={`/${locale}#contact`}
            className={css.contactLink}
            onClick={closeMenu}
          >
            {translations.navigation.letsTalk}
          </Link>
        </nav>
      </div>
    </header>
  );
}
