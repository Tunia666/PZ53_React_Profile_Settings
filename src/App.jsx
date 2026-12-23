import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const displayName = name.trim() ? name.trim() : "Гость";

  return (
    <main className="shell">
      <p className="eyebrow">useState</p>
      <h1>Настройки профиля</h1>
      <section className={`panel profile ${darkMode ? "dark" : ""}`}>
        <h2>Здравствуйте, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <div className="toolbar">
          <button onClick={() => setDarkMode((prev) => !prev)}>
            Сменить тему
          </button>
          <button
            className="secondary"
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>
        {showDetails && (
          <p className="muted">
            Тема: {darkMode ? "тёмная" : "светлая"}. Имя в профиле: {displayName}.
          </p>
        )}
      </section>
    </main>
  );
}
