import axios from 'axios'

const baseurl = 'https://api.openweathermap.org/data/2.5/weather'


const getCurrentWeather=({lat,lon,API_KEY})=>{
    const request=axios.get(`${baseurl}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`)
    return request.then(response=>response.data)
}

export default { getCurrentWeather }