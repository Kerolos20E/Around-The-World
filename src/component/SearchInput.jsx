function SearchInput({ countriesList, filterCountriesList }) {
  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerm = e.target.elements.search.value;

    if (!countriesList || !Array.isArray(countriesList)) return;

    const filteredCountries =
      !searchTerm || searchTerm === ""
        ? countriesList
        : countriesList.filter((country) =>
            country.name.toLowerCase().includes(searchTerm.toLowerCase()),
          );
    filterCountriesList(filteredCountries);
  };
  return (
    <form className="form relative inline-block" onSubmit={handleSearch}>
      <button className="absolute left-2 top-1/2 -translate-y-1/2 p-1">
        <svg
          width="17"
          height="16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="search"
          className="h-5 w-5 text-gray-700"
        >
          <path
            d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9"
            stroke="currentColor"
            strokeWidth="1.333"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      </button>
      <input
        className="input rounded-full border-2 border-transparent px-8 py-3 placeholder-gray-400 shadow-md transition-all duration-300 focus:border-blue-500 focus:outline-none dark:bg-gray-800"
        placeholder="Search..."
        required=""
        type="text"
        name="search"
      />
      <button
        type="reset"
        className="absolute left-52 top-1/2 -translate-y-1/2 p-1"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-700 dark:text-gray-100"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          ></path>
        </svg>
      </button>
    </form>
  );
}

export default SearchInput;
