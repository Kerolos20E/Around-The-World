import CountryCard from "./CountryCard";

function CountryList({ data }) {
  return (
    <div className="mx-auto mt-8 grid justify-between gap-10 gap-y-12 md:mt-12 md:grid-cols-[repeat(2,minmax(0,_auto))] lg:grid-cols-[repeat(4,minmax(0,_auto))] lg:gap-y-[70px]">
      {data && data.length ? (
        data.map((country) => (
          <CountryCard
            key={country.alpha3Code}
            name={country.name}
            capital={country.capital}
            region={country.region}
            flag={country.flags.svg}
            population={country.population}
          />
        ))
      ) : (
        <p>Empty</p>
      )}
    </div>
  );
}

export default CountryList;
