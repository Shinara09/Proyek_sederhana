export default function WeatherCard({ w, gmapsHref }) {
  if (!w) return null;

  return (
    <div className="card bg-base-200">
      <div className="card-body">
        <div className="flex items-start justify-between gap-3">
          <h2 className="card-title">{w.name}</h2>
          {gmapsHref && (
            <a
              className="link link-primary text-sm"
              href={gmapsHref}
              target="_blank"
              rel="noreferrer"
            >
              Lihat di Peta
            </a>
          )}
        </div>

        <div className="flex items-center gap-4">
          <img
            alt="ikon"
            src={`https://openweathermap.org/img/wn/${w.icon}@2x.png`}
          />
          <div>
            <div className="text-4xl font-bold">{w.temp}°C</div>
            <div className="capitalize">{w.desc}</div>
            <div className="text-sm opacity-70">
              Kelembapan {w.humidity}% • Angin {w.wind} m/s
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
