import { useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [notifications, setNotifications] = useState(false);
  // TODO 1: вычислите displayName, если строка пустая — Гость
  const displayName = name.trim() || "Гость";
  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Настройки профиля</h1>
      {/* TODO 2: меняйте класс dark по darkMode */}
      <section className={darkMode ? "panel profile dark" : "panel profile"}>
        <h2>Здравствуйте, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          {/* TODO 3: реализуйте управляемое поле */}
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <label><input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /> Получать уведомления</label>
        <p className="muted">Уведомления: {notifications ? "Включены" : "Выключены"}</p>
        <div className="toolbar">
          {/* TODO 4: реализуйте переключение темы */}
          <button onClick={() => setDarkMode((previous) => !previous)}>Сменить тему</button>
          {/* TODO 5: реализуйте переключение подробностей и подписи кнопки */}
          <button className="secondary" onClick={() => setShowDetails((previous) => !previous)}>
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>
        {/* TODO 6: условно покажите блок с информацией */}
        {showDetails && <div className="details">Имя профиля: {displayName}</div>}
        <p className="muted">Тема: {darkMode ? "тёмная" : "светлая"}</p>
      </section>
    </main>
  );
}
