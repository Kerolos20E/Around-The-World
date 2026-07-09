import { Link, useParams } from "react-router-dom";
import useFetchData from "../useFetchData";

function Country() {
  const { country } = useParams();
  const { Countrise, isLoading, isError } = useFetchData(country);
  console.log(Countrise);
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
        <div className="pb-10">
          <Link
            className="mb-16 inline-block rounded-md bg-white p-3 md:mb-20"
            to="/"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="call-made">
                <path
                  id="Shape"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M5.8922 3.53553L7.07071 4.71405L3.18162 8.60313L18.0309 8.60313L18.0309 10.253L3.18162 10.253L7.07071 14.1421L5.8922 15.3206L-0.000355655 9.42809L5.8922 3.53553Z"
                  fill="#111827"
                />
              </g>
            </svg>
          </Link>
          <div className="grid gap-11 lg:grid-cols-2 lg:gap-36">
            <img
              className="w-full"
              src={Countrise?.flags?.svg}
              alt={Countrise?.name}
            />
            <div>
              <h1 className="mb-4 text-3xl font-extrabold lg:mb-7">
                {Countrise?.name}
              </h1>
              <div className="flex flex-col gap-8 md:gap-40 lg:flex-row">
                <div className="flex flex-col gap-5">
                  <p>
                    <span className="font-semibold">Population: </span>
                    <span className="font-light">
                      {parseInt(Countrise?.population).toLocaleString()}
                    </span>
                  </p>

                  <p>
                    <span className="font-semibold">Region: </span>
                    <span>{Countrise?.region}</span>
                  </p>

                  <p>
                    <span className="font-semibold">Sub Region: </span>
                    <span>{Countrise?.subregion}</span>
                  </p>

                  <p>
                    <span className="font-semibold">Capital: </span>
                    <span>{Countrise?.capital}</span>
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <p>
                    <span className="font-semibold">Top Level Domain: </span>
                    <span>{Countrise?.topLevelDomain?.join(", ")}</span>
                  </p>

                  <p>
                    <span className="font-semibold">Currencies: </span>
                    <span className="font-thin">
                      {Countrise?.currencies &&
                        Countrise.currencies
                          .map((currency) => currency.name)
                          .join(", ")}
                    </span>
                  </p>

                  <p>
                    <span className="font-semibold">Languages: </span>
                    <span className="font-thin">
                      {Countrise?.languages &&
                        Countrise.languages.map((lang) => lang.name).join(", ")}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Country;
