import styles from "./styles.module.css";
import { useLanguage } from "../../context/languageContext";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        {language === "en"
          ? "English language was chosen"
          : "Русский язык выбран"}
      </h1>

      <button className={styles.btn} onClick={toggleLanguage}>
        Switch language
      </button>
    </div>
  );
}

