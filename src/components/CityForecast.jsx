import { useEffect, useState, useRef } from "react"

export default function CityForecast({selectedCity}) {
    
    useEffect(() => {
        fetch("../mockData/weatherData.js")
            .then((response) => response.json())
            .then((data) => (data)) //Need to name the actions of the anonymous function
    }, [])
    
    return (
        <>
            {selectedCity && <div>
                <h2>Forecast</h2>
                <p>{selectedCity.summary}</p>
                <p>{selectedCity.details}</p>
            </div>}
            {/* <button onClick={setSelectedCity(null)}> Back to City List</button>  */}
        </>
    )
}