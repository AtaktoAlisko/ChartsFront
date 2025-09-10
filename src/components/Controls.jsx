import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Controls = ({
  imei,
  imeisList,
  setImei,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onLoad,
  loading,
  maxPoints,
  setMaxPoints,
}) => {
  return (
    <section className="controls">
      <div className="controls__row">
        <label className="controls__field">
          <span className="controls__label">IMEI</span>
          <select
            className="controls__select"
            value={imei}
            onChange={(e) => setImei(e.target.value)}
          >
            <option value="">-- Выберите --</option>
            {imeisList.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>

        <label className="controls__field">
          <span className="controls__label">Start</span>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            showTimeSelect
            dateFormat="yyyy-MM-dd HH:mm:ss"
            className="controls__input"
          />
        </label>

        <label className="controls__field">
          <span className="controls__label">End</span>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            showTimeSelect
            dateFormat="yyyy-MM-dd HH:mm:ss"
            className="controls__input"
          />
        </label>

        <label className="controls__field">
          <span className="controls__label">Сэмплинг (макс точек)</span>
          <select
            className="controls__select"
            value={String(maxPoints)}
            onChange={(e) => setMaxPoints(Number(e.target.value))}
          >
            <option value="500">500</option>
            <option value="1000">1000</option>
            <option value="2000">2000</option>
            <option value="0">Без ограничений</option>
          </select>
        </label>
        <button
          className="button button--primary"
          onClick={onLoad}
          disabled={loading}
        >
          {loading ? "Загрузка..." : "Загрузить данные"}
        </button>
      </div>
    </section>
  );
};

export default Controls;
