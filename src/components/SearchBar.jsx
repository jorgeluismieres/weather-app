import { useState } from "react";

const SearchBar = ({ onSearch, onLocate }) => {
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (query) onSearch(query);
  };

  return (
    <div className="search">
      <form
        onSubmit={submit}
        className="search-form"
        role="search"
        aria-label="Buscar ciudad"
      >
        <input
          className="search-input"
          type="text"
          placeholder="Buscar ciudad..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button
          className="locate-btn"
          type="button"
          aria-label="Usar mi ubicación"
          onClick={onLocate}
          title="Usar mi ubicación"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M11 2v2.06A8.002 8.002 0 0 0 4.06 11H2v2h2.06A8.002 8.002 0 0 0 11 19.94V22h2v-2.06A8.002 8.002 0 0 0 19.94 13H22v-2h-2.06A8.002 8.002 0 0 0 13 4.06V2h-2Zm1 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
          </svg>
        </button>
      </form>
    </div>
  );
};
export default SearchBar;
