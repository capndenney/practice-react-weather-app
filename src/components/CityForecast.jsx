import { useEffect, useState } from "react"
import weatherData from "../mockData/weatherData"

export default function CityForecast({selectedCity, onBack}) {

    const [ forecast, setForecast ] = useState()

    useEffect(() => {
        const obj = weatherData.find(city => city.cityKey === selectedCity)
        // setForecast(weatherData[selectedCity])
        setForecast(obj)
    }, [selectedCity])
    
    return (
        <>
            {selectedCity && forecast && <div>
                <h2>Forecast</h2>
                <p>{forecast.summary}</p>
                <p>{forecast.details}</p>
            </div>}
            <button onClick={onBack}>Back to City List</button> 
        </>
    )
}