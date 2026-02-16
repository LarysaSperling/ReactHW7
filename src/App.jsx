import LanguageSwitcher from "./components/languageSwitcher";
import LocalizedText from "./components/localizedText";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <LanguageSwitcher />
      <LocalizedText />
    </div>
  );
}

