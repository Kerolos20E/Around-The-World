import Select from "react-select";

const options = [
  { value: "all", label: "All regions" },
  { value: "africa", label: "Africa" },
  { value: "asia", label: "Asia" },
  { value: "europe", label: "Europe" },
  { value: "oceania", label: "Oceania" },
];

function RegionMenu({ countriesList, filterCountriesList }) {
  const handleRegionChange = (selectedOption) => {
    const region = selectedOption.value;

    const filteredCountries =
      region === "all"
        ? countriesList
        : Array.isArray(countriesList)
          ? countriesList.filter(
              (country) => country.region.toLowerCase() === region,
            )
          : [];
    filterCountriesList(filteredCountries);
    console.log(countriesList);
    console.log(Array.isArray(countriesList));
  };

  return (
    <Select
      defaultValue={options[0]}
      options={options}
      onChange={handleRegionChange}
      className="inline-block w-64"
      classNames={{
        input: () => "dark:!text-gray-100",
        singleValue: () => "dark:text-gray-100",
        control: () =>
          "flex h-12 items-center justify-between gap-12 rounded-md dark:bg-gray-800 !border-none pl-4 pr-2 shadow",
        indicatorSeparator: () => "hidden",
        option: () => "hover:!text-gray-800",
        menu: () => "bg-gray-100 dark:bg-gray-800 dark:text-gray-100",
      }}
    />
  );
}

export default RegionMenu;
