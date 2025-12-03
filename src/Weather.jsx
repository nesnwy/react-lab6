import { useState, useEffect } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getWeather() {
    try {
      setLoading(true);
      setError("");
      setData(null);

      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geo = await geoRes.json();

      if (!geo.results) {
        setError("Місто не знайдено");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geo.results[0];

      const wRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const w = await wRes.json();
      setData(w.current_weather);
    } catch (e) {
      setError("Помилка запиту");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Введіть місто"
      />
      <button onClick={getWeather}>Отримати погоду</button>

      {loading && <p>Завантаження...</p>}
      {error && <p>{error}</p>}
      {data && (
        <p>
          Температура: {data.temperature}°C | Вітер: {data.windspeed} км/год
        </p>
      )}
    </div>
  );
}

export default Weather;
