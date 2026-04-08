import Infobox from "./Infobox";
import SearchButton from "./SearchButton";
import { useState } from "react";

export default function WeatherApp() {
  let [weatherinfo, setWeatherinfo] = useState({
    city: "wonderland",
    temp: 24.84,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 47,
    feelslike: 24.84,
    weather: "haze",
  });

  let updateInfo = (newinfo) => {
    setWeatherinfo(newinfo);
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h2>weather app</h2>
      <SearchButton updateInfo={updateInfo} />
      <Infobox info={weatherinfo} />
    </div>
  );
}
