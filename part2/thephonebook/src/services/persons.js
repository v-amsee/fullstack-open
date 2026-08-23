
import axios from 'axios'

const baseurl = 'http://localhost:3001/persons'

const getAll =() => {
    const request = axios.get(baseurl)
    return request.then(response => response.data)
}

const post = (newObject) => {
    const request =axios.post(baseurl, newObject)
    return request.then(response => response.data)
}

const deletePerson = (id) => {
    const request = axios.delete(`${baseurl}/${id}`)
    return request.then(response => response.data)
}

const update = (id,updatedObject)=> {
    const request = axios.put(`${baseurl}/${id}`,updatedObject)
    return request.then(response => response.data)
}

export default { getAll, post, deletePerson, update }