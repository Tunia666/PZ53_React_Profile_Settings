import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const displayName = name.trim() ? name.trim() : "Гость";

  return (
    <main className="shell">
      <p className="eyebrow">Профиль</p>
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
          <div className="card" style={{ marginTop: 15 }}>
            <p>
              <strong>Статус:</strong> Активный пользователь
            </p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Все изменения сохраняются мгновенно в состоянии компонента.
            </p>
          </div>
        )}
        <p className="muted" style={{ marginTop: 15 }}>
          Тема: {darkMode ? "тёмная" : "светлая"}
        </p>
      </section>
    </main>
  );
}
