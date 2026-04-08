import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchButton.css";
import { useState } from "react";

export default function SearchButton({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "5893aab7e8f46da08f29002e3f6a5fb3";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let jsonresponse = await response.json();
      let result = {
        city: city,
        temp: jsonresponse.main.temp,
        tempMin: jsonresponse.main.temp_min,
        tempMax: jsonresponse.main.temp_max,
        humidity: jsonresponse.main.humidity,
        feelslike: jsonresponse.main.feels_like,
        weather: jsonresponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (error) {
      throw error;
    }
  };


let handleChange = (event) => {
  setCity(event.target.value);
};

let handleSubmit = async (event) => {
  try {
    event.preventDefault();
    console.log(city);
    setCity("");
    let newinfo = await getWeatherInfo();
    updateInfo(newinfo);
  } catch (error) {
    setError(true);
  }
}

  return (
    <div className="searchbutton">
      <form onSubmit={handleSubmit}>
        <TextField
          id="City"
          label="City-Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          required
        />
        <br /> <br />
        <Button variant="contained" type="submit">
         
          Search
        </Button>
      </form>
      {error && <p styles={{ color: "red" }}>no such place exist</p>}
    </div>
  );

};
