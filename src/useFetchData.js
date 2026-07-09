import { useEffect, useState } from "react";

const useFetchData = (country) => {
  const [Countrise, SetCountries] = useState([]);
  const [FilterCountries, SetFilterCountries] = useState([]);
  const [isLoading, SetisLoading] = useState(false);
  const [isError, SetisError] = useState(false);

  useEffect(() => {
    if (country) {
      fetchDataFromAPI();
    } else {
      fetchDataFromLocalStorge();
    }
  }, [country]);

  const fetchDataFromAPI = () => {
    let url =
      "/api/countries?fields=name,capital,currencies,region,flags,population";

    SetisLoading(true);

    if (country) {
      url = `/api/name/${country}`;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Network error");
        return response.json();
      })
      .then((data) => {
        console.log("API Response:", data);
        if (country) {
          // /name/{country} returns an array, take the first match
          SetCountries(data[0]);
        } else {
          SetCountries(data);
          SetFilterCountries(data);
          localStorage.setItem("countries", JSON.stringify(data));
        }
      })
      .catch((err) => {
        console.log(err);
        SetisError(true);
      })
      .finally(() => SetisLoading(false));
  };

  const fetchDataFromLocalStorge = () => {
    SetisLoading(true);
    const data = JSON.parse(localStorage.getItem("countries"));
    if (data && Array.isArray(data) && data.length > 0) {
      SetCountries(data);
      SetFilterCountries(data);
      SetisLoading(false);
    } else {
      fetchDataFromAPI();
    }
  };

  return { Countrise, isLoading, isError, FilterCountries, SetFilterCountries };
};

export default useFetchData;
