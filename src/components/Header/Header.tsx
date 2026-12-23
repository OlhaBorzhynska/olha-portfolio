import Link from "next/link";
import en from "@/i18n/en";
import uk from "@/i18n/uk";
import type { Locale } from "@/i18n/types";
import css from "./Header.module.css";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const translations = locale === "uk" ? uk : en;

  return (
    <header className={css.header}>
      <div className={`${css.container} container`}>
        <Link href={`/${locale}`} className={css.logo} aria-label="Home">
          OB
        </Link>

        <nav className={css.navigation} aria-label="Main navigation">
          <Link href={`/${locale}#home`}>{translations.navigation.home}</Link>

          <Link href={`/${locale}#about`}>{translations.navigation.about}</Link>

          <Link href={`/${locale}#projects`}>
            {translations.navigation.projects}
          </Link>
        </nav>

        <Link href={`/${locale}#contact`} className={css.contactLink}>
          {translations.navigation.letsTalk}
        </Link>
      </div>
    </header>
  );
}
