import { useLanguage } from "../../context/languageContext";
import styles from "./styles.module.css";

const text = {
  ru: {
    title: "Русский язык выбран",
    desc: "Это пример переключения языка через Context.",
  },
  en: {
    title: "English language was chosen",
    desc: "This is an example of language switching via Context.",
  },
};

export default function LocalizedText() {
  const { language } = useLanguage();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          {text[language].title}
        </h1>

        <p className={styles.desc}>
          {text[language].desc}
        </p>
      </div>
    </div>
  );
}
