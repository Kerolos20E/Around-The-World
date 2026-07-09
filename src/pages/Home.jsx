import CountryList from "../component/CountryList";
import RegionMenu from "../component/RegionMenu";
import SearchInput from "../component/SearchInput";
import useFetchData from "../useFetchData";

function Home() {
  const { Countrise, isLoading, isError, FilterCountries, SetFilterCountries } =
    useFetchData();

  return (
    <>
      {isError && (
        <p className="font-bold text-center text-3xl">Something went worng !</p>
      )}
      {isLoading && (
        <p className="font-bold text-center text-3xl">
          Loading countries data ...!
        </p>
      )}
      {!isError && !isLoading && (
        <>
          <div className="flex flex-col justify-between gap-10 md:h-14 md:flex-row md:gap-0">
            <SearchInput
              countriesList={Countrise}
              filterCountriesList={SetFilterCountries}
            />
            <RegionMenu
              countriesList={Countrise}
              filterCountriesList={SetFilterCountries}
            />
          </div>
          <CountryList data={FilterCountries} />
        </>
      )}
    </>
  );
}

export default Home;
