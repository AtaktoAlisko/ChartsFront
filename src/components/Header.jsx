import React from "react";

const Header = ({ theme, setTheme }) => {
  return (
    <header className="app-header">
      <div className="app-header__brand">Murat Alibek</div>
      <div className="app-header__actions">
        <label className="controls__field" style={{ margin: 0 }}>
          <span className="controls__label">Тема</span>
          <select
            className="controls__select"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="dark">Тёмная</option>
            <option value="light">Светлая</option>
          </select>
        </label>
      </div>
    </header>
  );
};

export default Header;
