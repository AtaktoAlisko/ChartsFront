import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import Controls from "./components/Controls";
import MetricChart from "./components/MetricChart";
import TrackMap from "./components/TrackMap";

function App() {
  const [imei, setImei] = useState("");
  const [imeisList, setImeisList] = useState([]);
  const [startDate, setStartDate] = useState(
    new Date(new Date().setHours(0, 0, 0, 0))
  );
  const [endDate, setEndDate] = useState(new Date());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [maxPoints, setMaxPoints] = useState(1000);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  // We always render known metrics; no dynamic field selection

  useEffect(() => {
    const savedMax = localStorage.getItem("maxPoints");
    if (savedMax) setMaxPoints(Number(savedMax));
  }, []);

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("theme-light");
    } else {
      document.body.classList.remove("theme-light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("maxPoints", String(maxPoints));
  }, [maxPoints]);

  // no selectedFields persistence

  // Получаем список IMEI
  useEffect(() => {
    axios
      .get("/api/imeis")
      .then((res) => setImeisList(res.data.imeis || []))
      .catch((err) => console.error(err));
  }, []);

  // removed dynamic fields fetching and selection

  const loadData = () => {
    if (!imei) {
      alert("Выберите IMEI!");
      return;
    }
    setLoading(true);

    const start = startDate.toISOString();
    const end = endDate.toISOString();

    const params = new URLSearchParams({ imei, start, end });

    axios
      .get(`/api/telemetry?${params.toString()}`)
      .then((res) => setData(res.data))
      .catch((err) => {
        console.error(err);
        alert("Ошибка при загрузке данных");
      })
      .finally(() => setLoading(false));
  };

  const formatChartData = (field) =>
    data?.series?.[field]
      ? data.series[field].map((item) => ({
          time: item.time, // ISO UTC string from API
          value: item.value,
        }))
      : [];

  const timeTickFormatter = (iso) => {
    try {
      const d = new Date(iso);
      const fmt = new Intl.DateTimeFormat("ru-KZ", {
        timeZone: "Asia/Almaty",
        year: "2-digit",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
      return fmt.format(d);
    } catch (e) {
      return iso;
    }
  };

  const positions =
    data?.track
      ?.filter((p) => p.lat != null && p.lon != null)
      .map((p) => [p.lat, p.lon]) || [];

  return (
    <div className="app">
      <Header theme={theme} setTheme={setTheme} />

      <main className="container">
        <Controls
          imei={imei}
          imeisList={imeisList}
          setImei={setImei}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          onLoad={loadData}
          loading={loading}
          maxPoints={maxPoints}
          setMaxPoints={setMaxPoints}
        />

        <div className="grid">
          <MetricChart
            title="Main Power Voltage (В)"
            data={formatChartData("main_power_voltage")}
            yDomain={["dataMin - 1", "dataMax + 1"]}
            color="#22d3ee"
            maxPoints={maxPoints}
            timeTickFormatter={timeTickFormatter}
            unit="В"
          />

          <MetricChart
            title="Speed (км/ч)"
            data={formatChartData("speed")}
            color="#22d3ee"
            maxPoints={maxPoints}
            timeTickFormatter={timeTickFormatter}
            unit="км/ч"
          />

          <MetricChart
            title="FLS485 Level 2"
            data={formatChartData("fls485_level_2")}
            color="#22d3ee"
            maxPoints={maxPoints}
            timeTickFormatter={timeTickFormatter}
          />

          <TrackMap positions={positions} />
        </div>
      </main>
    </div>
  );
}

export default App;
