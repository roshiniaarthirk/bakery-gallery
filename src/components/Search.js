function Search({ setSearch }) {
  return (
    <div className="search">
      <input
        type="text"
        placeholder="Search cakes..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default Search;