
import axios from 'axios'

const baseurl = 'https://studies.cs.helsinki.fi/restcountries'

const getAll =() => {
    const request = axios.get(`${baseurl}/api/all`)
    return request.then(response => response.data)
}

export default { "getAll": getAll }

