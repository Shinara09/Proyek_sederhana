import { useEffect, useMemo, useState } from "react";
import {
  fetchWeatherByCity,
  fetchWeatherByCoords,
  geocode,
} from "../services/weather";
import WeatherCard from "../components/WeatherCard";
import WeatherSearch from "../components/WeatherSearch";

async function onLogout() {
  const confirmation = confirm("Yakin Logout?");
  if (!confirmation) return;
  localStorage.removeItem("token");
  window.location.href = "/login";
}

export default function Weather() {
  // State
  const [w, setW] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("Purwosari, ID");
  const [suggestions, setSuggestions] = useState([]);
  const [finding, setFinding] = useState(false);

  // Fetch default saat mount
  useEffect(() => {
    (async () => {
      try {
        setW(await fetchWeatherByCity("Purwosari,ID"));
      } catch {
        setErr("Gagal memuat cuaca awal. Cek API key & jaringan.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Debounce search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        setFinding(true);
        const items = await geocode(query, 6);
        setSuggestions(items);
      } finally {
        setFinding(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  // Pick suggestion
  async function pickSuggestion(item) {
    try {
      setLoading(true);
      setErr("");
      setSuggestions([]);
      setQuery(
        `${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`
      );
      const data = await fetchWeatherByCoords(item.lat, item.lon);
      setW(data);
    } catch {
      setErr("Gagal memuat cuaca untuk lokasi terpilih.");
    } finally {
      setLoading(false);
    }
  }

  // Search manual
  async function onSearch(e) {
    e?.preventDefault?.();
    if (!query?.trim()) return;
    try {
      setLoading(true);
      setErr("");
      const data = await fetchWeatherByCity(query.trim());
      setW(data);
      setSuggestions([]);
    } catch {
      setErr(
        "Lokasi tidak ditemukan. Coba format: Kota, Negara (mis: Purwosari, ID)."
      );
    } finally {
      setLoading(false);
    }
  }

  // Gunakan GPS
  async function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setErr("Geolocation tidak didukung browser ini.");
      return;
    }
    try {
      setLoading(true);
      setErr("");
      const pos = await new Promise((res, rej) =>
        navigator.geolocation.getCurrentPosition(res, rej, {
          enableHighAccuracy: true,
          timeout: 10000,
        })
      );
      const { latitude: lat, longitude: lon } = pos.coords;
      const data = await fetchWeatherByCoords(lat, lon);
      setW(data);
      setQuery(`${data.name}, ID`);
    } catch {
      setErr("Gagal mengambil lokasi. Pastikan izin GPS diizinkan.");
    } finally {
      setLoading(false);
    }
  }

  // Google Maps link
  const gmapsHref = useMemo(() => {
    if (!w?.coord) return null;
    const { lat, lon } = w.coord;
    return `https://www.google.com/maps?q=${lat},${lon}`;
  }, [w?.coord]);

  // UI
  if (loading && !w) return <div className="skeleton h-32 w-full" />;
  if (err && !w) return <div className="alert alert-error">{err}</div>;

  return (
    <div className="grid gap-4 max-w-md mx-auto">
      <WeatherSearch
        query={query}
        setQuery={setQuery}
        onSearch={onSearch}
        suggestions={suggestions}
        pickSuggestion={pickSuggestion}
        finding={finding}
      />

      {w && <WeatherCard w={w} gmapsHref={gmapsHref} />}

      <div className="flex gap-2">
        <button className="btn btn-outline" onClick={() => location.reload()}>
          Muat Ulang
        </button>
        <button className="btn" onClick={useMyLocation}>
          Gunakan Lokasiku
        </button>
        <button className="btn btn-error ml-auto" onClick={onLogout}>
          Logout
        </button>
      </div>

      {err && w && <div className="alert alert-warning">{err}</div>}
    </div>
  );
}
