export default function WeatherSearch({
  query,
  setQuery,
  onSearch,
  suggestions,
  pickSuggestion,
  finding,
}) {
  return (
    <>
      {/* Search bar */}
      <form onSubmit={onSearch} className="join w-full">
        <input
          className="input input-bordered join-item w-full"
          placeholder="Cari lokasi (cth: Purwosari, ID)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary join-item" type="submit">
          Cari
        </button>
      </form>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <ul className="menu bg-base-200 rounded-box shadow max-h-56 overflow-auto">
          {suggestions.map((it, i) => (
            <li key={`${it.lat}-${it.lon}-${i}`}>
              <button type="button" onClick={() => pickSuggestion(it)}>
                {it.name}
                {it.state ? `, ${it.state}` : ""}, {it.country}
              </button>
            </li>
          ))}
          {finding && <li className="opacity-60 px-4 py-2">Mencari…</li>}
        </ul>
      )}
    </>
  );
}
