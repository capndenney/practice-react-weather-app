import { useState } from "react";
import CityList from "./components/CityList.jsx";
import "./App.css";
import CityForecast from "./components/CityForecast.jsx";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app">
      <h1> Weather Forecast</h1>
      {!selectedCity ? (
        <>
          <p>Please select a city</p>
          <CityList onSelectCity={setSelectedCity} />
        </>
      ) : (
        <>
          <CityForecast
            selectedCity={selectedCity}
            onBack={() => setSelectedCity(null)}
          />
        </>
      )}
    </div>
  );
}

export default App;
