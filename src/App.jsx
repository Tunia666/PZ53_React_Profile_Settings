import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [notifications, setNotifications] = useState(false);

  // TODO 1: вычислите displayName, если строка пустая — Гость
  const displayName = name.trim() ? name.trim() : "Гость";

  return (
    <main className="shell">
      <p className="eyebrow">Практическое задание №53</p>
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
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>

        <div className="toolbar">
          {/* TODO 4: реализуйте переключение темы */}
          <button type="button" onClick={() => setDarkMode((prev) => !prev)}>
            Сменить тему
          </button>

          {/* TODO 5: реализуйте переключение подробностей и подписи кнопки */}
          <button
            type="button"
            className="secondary"
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>

        {/* TODO 6: условно покажите блок с информацией */}
        {showDetails && (
          <div className="details">
            <p>
              Дополнительные сведения: имя обновляется сразу при вводе, а
              переключатели темы и подробностей работают независимо.
            </p>
          </div>
        )}

        {/* Дополнительное задание: checkbox «Получать уведомления» */}
        <div className="field">
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />{" "}
            Получать уведомления —{" "}
            <strong>{notifications ? "Включены" : "Выключены"}</strong>
          </label>
        </div>

        <p className="muted">Тема: {darkMode ? "тёмная" : "светлая"}</p>
      </section>
    </main>
  );
}
