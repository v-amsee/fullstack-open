import { useState, useEffect } from "react";
import axios from "axios";
import countriesService from "./services/countries";
import weatherService from "./services/weather";

const api_key = import.meta.env.VITE_SOME_KEY;

const App = () => {
  const [countries, setCountries] = useState([]);
  const [searchCountry, setSearchCountry] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    countriesService.getAll().then((countries) => {
      setCountries(countries);
    });
  }, []);

  const showCountry = (country) => {
    setSelectedCountry(country);
  };

  const getCurrentWeather = (country) => {
    weatherService
      .getCurrentWeather({
        lat: country.latlng[0],
        lon: country.latlng[1],
        API_KEY: api_key,
      })
      .then((data) => {
        setWeather(data);
      });
  };
  const Filter = ({ searchCountry }) => {
    const matches = countries.filter((country) =>
      country.name.common.toLowerCase().includes(searchCountry.toLowerCase()),
    );

    useEffect(() => {
      if (matches.length === 1) {
        getCurrentWeather(matches[0]);
      }
    }, [matches.length === 1 ? matches[0].cca2 : null]);
    if (matches.length === 1) {
      return (
        <>
          <h1>{matches[0].name.common}</h1>
          <p>Capital {matches[0].capital}</p>
          <p>Area {matches[0].area}</p>
          <h2>Languages</h2>
          <ul className="countries-list-ul">
            {Object.entries(matches[0].languages).map(([code, language]) => (
              <li className="countries-list-li" key={code}>
                {language}
              </li>
            ))}
          </ul>
          <img src={matches[0].flags.png}></img>
          {weather && (
            <>
              <h2>Weather in {matches[0].capital}</h2>
              <p>Temperature {weather.main.temp} Celsius</p>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              />
              <p>Wind {weather.wind.speed} m/s</p>
            </>
          )}
        </>
      );
    } else if (matches.length <= 10 && matches.length > 1) {
      if (selectedCountry) {
        return (
          <>
            <ul className="countries-list-ul">
              {matches.map((match) => (
                <li className="countries-list-li" key={match.cca2}>
                  {match.name.common}
                  <button
                    className="showButton"
                    onClick={() => {
                      showCountry(match);
                    }}
                  >
                    Show
                  </button>
                </li>
              ))}
            </ul>
            <h1>{selectedCountry.name.common}</h1>
            <p>Capital {selectedCountry.capital}</p>
            <p>Area {selectedCountry.area}</p>
            <h2>Languages</h2>
            <ul>
              {Object.entries(selectedCountry.languages).map(
                ([code, language]) => (
                  <li key={code}>{language}</li>
                ),
              )}
            </ul>
            <img src={selectedCountry.flags.png}></img>
          </>
        );
      } else {
        return (
          <ul className="countries-list-ul">
            {matches.map((match) => (
              <li className="countries-list-li" key={match.cca2}>
                {match.name.common}
                <button
                  className="showButton"
                  onClick={() => {
                    showCountry(match);
                  }}
                >
                  Show
                </button>
              </li>
            ))}
          </ul>
        );
      }
    } else {
      return (
        <>
          <p>Too many matches, specify another filter</p>
        </>
      );
    }
  };

  return (
    <div>
      <div>
        find countries{" "}
        <input
          value={searchCountry}
          onChange={(e) => setSearchCountry(e.target.value)}
        />
      </div>
      <Filter searchCountry={searchCountry}></Filter>
    </div>
  );
};
export default App;
