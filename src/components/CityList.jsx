import weatherData from "../mockData/weatherData";

function CityList({ onSelectCity }) {

return(
    <div className="city-list">
        <h2> Select a City</h2>
        <ul>
        {weatherData.map((city) => (
            <li key={city.cityKey} onClick={()=> onSelectCity(city.cityKey)}>
                {city.cityName}
            </li>
        ))}
        </ul>
        </div>
);
}
export default CityList;