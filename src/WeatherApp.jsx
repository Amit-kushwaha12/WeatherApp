import { useState } from "react";
import SearchBox from "./searchbox";
import InfoBox from "./InfoBox";
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        
        city:"Delhi",
fellsLike: 29.15,
humidity: 45,
temMax: 29.05,
temMin: 29.05,
temp: 29.05,
weather: "haze",
     });



let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
}




    return(
        <div style={{textAlign:"center"}}>
            <h2 style={{color:"black"}}>Weather App by Amit </h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}