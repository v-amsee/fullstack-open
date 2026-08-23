import { useState,useEffect } from 'react'
import axios from 'axios'
import personsService from './services/persons'

import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newfilter, setFilter] = useState('')
  const [newNotification,setNotification]=useState(null)
  const [errorMessage,setErrorMessage]=useState(null)

  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(newfilter.toLowerCase())
  )

  const hooks = () => {
    personsService.getAll().then(data => {
      setPersons(data)
    })
  }

  useEffect(hooks, [])

  const deletePerson = (id) => {
    const person = persons.find(p => p.id === id)
    if (window.confirm(`Delete ${person.name}?`)) {
      personsService.deletePerson(id).then(() => {
        setPersons(persons.filter(p => p.id !== id))
      }).catch((error)=>  
        {
        setNotification({message:`Information of ${person.name} has already been removed from server`,type:"error"})
        setTimeout(()=>{setNotification(null)},5000)})
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification newNotification={newNotification}/>
      <Filter newfilter={newfilter} setFilter={setFilter} />
      <h2>add a new</h2>
      <PersonForm newName={newName} setNewName={setNewName} newNumber={newNumber} setNewNumber={setNewNumber} persons={persons} setPersons={setPersons} setNotification={setNotification} />
      <h2>Numbers</h2>
      <Persons filteredPersons={filteredPersons} deletePerson={deletePerson} />
    </div>
  )
}

export default App