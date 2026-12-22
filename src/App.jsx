import { useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const displayName = name.trim() || "Гость";
  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Настройки профиля</h1>
      <section className={darkMode ? "panel profile dark" : "panel profile"}>
        <h2>Здравствуйте, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <div className="toolbar">
          <button onClick={() => setDarkMode((value) => !value)}>
            Сменить тему
          </button>
          <button
            className="secondary"
            onClick={() => setShowDetails((value) => !value)}
          >
            {showDetails ? "Скрыть подробности" : "Подробнее"}
          </button>
        </div>
        <p className="muted">Тема: {darkMode ? "тёмная" : "светлая"}</p>
        {showDetails && (
          <div className="hint">
            <p className="muted">
              Имя хранится в состоянии компонента и обновляется при вводе.
            </p>
            <p className="muted">
              Переключатели темы и подробностей тоже управляются useState.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
