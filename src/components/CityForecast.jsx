import { useEffect, useState, useRef } from "react"
import weatherData from "../mockData/weatherData"

export default function CityForecast({selectedCity, setSelectedCity}) {

    const [forecast, setForecast] = useState()

    useEffect(() => {
        setForecast(weatherData[{selectedCity}])

             //Need to name the actions of the anonymous function
    }, [selectedCity])
    
    return (
        <>
            {selectedCity && <div>
                <h2>Forecast</h2>
                <p>{forecast.summary}</p>
                <p>{forecast.details}</p>
            </div>}
            <button onClick={setSelectedCity(null)}>Back to City List</button> 
        </>
    )
}