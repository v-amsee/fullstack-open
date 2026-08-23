import personsService from '../services/persons'

const PersonForm = ({ newName, setNewName, newNumber, setNewNumber, persons, setPersons, setNotification }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (persons.some(p => p.name === newName)) {
      if (window.confirm(`${newName} is already added to phonebook,replace the old number with a new one?`)) {
        const person = persons.find(p => p.name === newName)
        personsService.update(person.id, { ...person, number: newNumber })
          .then(updatedPerson => {
            setPersons(persons.map(p => p.id === updatedPerson.id ? updatedPerson : p))
            setNewName('')
            setNewNumber('')
          }).catch((error) =>{
        setNotification({message:`Information of ${person.name} has already been removed from server`,type:"error"})
        setTimeout(()=>{setNotification(null)},5000)})
      }
      return
    }
    personsService.post({ name: newName, number: newNumber })
      .then(NewPerson => {
        setPersons(persons.concat(NewPerson))
        setNotification({message:`Added ${NewPerson.name}`,type:"success"})
        setTimeout(()=>{setNotification(null)},5000)
        setNewName('')
        setNewNumber('')
      })
      }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        name: <input value={newName} onChange={(e) => setNewName(e.target.value)} />
      </div>
      <div>
        number: <input value={newNumber} onChange={(e) => setNewNumber(e.target.value)} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

export default PersonForm