import { useState } from 'react'


function App() {
  const [city, setcity] = useState("")
  const [err, seterr] = useState("")
  const [weather, setweather] = useState(null)

  function handleChange(e){
    setcity(e.target.value)
    
  }

  async function getdate(){

    if(!city.trim()){
      seterr("Please Enter a vaild city")
      setweather(null)
      return;
    }

    seterr(null)
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url=`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
    const response=await fetch(url)
    const data=await response.json()
    if(data.error){
      seterr(data.error.message)
      setweather(null)
      return;
    }
    setweather(data)



 }
 
  return (
    <>
    <h1 className='h-10 text-2xl bg-blue-400 text-center :'>Weather App</h1>
      <div className="bigBox bg-blue-300 h-100 w-100">
          <input type="text"  placeholder='Enter the cityname '  className='cityName border-3  w-85 h-10 ml-7 p-2' onChange={handleChange}/>
          <button className='btn border-2 mt-3 ml-35 border-black rounded-4xl p-1  hover:text-blue-800' onClick={getdate}>Check Weather</button>
      
      {err && (
        <p>{err}</p>
      )}

         {weather && (
          <div className="mt-6 space-y-2">
            <h2 className="text-xl font-semibold">
              {weather.location.name}, {weather.location.country}
            </h2>

            <p>
              🌡 Temperature: {weather.current.temp_c}°C
            </p>

            <p>
              🤒 Feels Like: {weather.current.feelslike_c}°C
            </p>

            <p>
              💧 Humidity: {weather.current.humidity}%
            </p>

            <p>
              🌬 Wind: {weather.current.wind_kph} km/h
            </p>

            <p>
              ☁ Condition: {weather.current.condition.text}
            </p>

            <img
              src={weather.current.condition.icon}
              alt={weather.current.condition.text}
            />
          </div>
        )}
      </div>
    </>
  )
}

export default App
