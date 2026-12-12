import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import "./ThemeSwitcher.css";

/** Toggle between light and icy-charcoal dark themes. */
export default function ThemeSwitcher() {
  const { theme, toggleTheme, isDark } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      className={`theme-switcher ${isDark ? "is-dark" : "is-light"}`}
      onClick={toggleTheme}
      title={isDark ? t("themeLight") : t("themeDark")}
      aria-label={isDark ? t("themeLight") : t("themeDark")}
    >
      <span className="theme-icon" aria-hidden="true">
        {isDark ? "☀" : "☾"}
      </span>
      <span className="theme-label">{isDark ? t("themeLight") : t("themeDark")}</span>
    </button>
  );
}
