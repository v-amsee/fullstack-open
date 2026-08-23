const Persons = ({ filteredPersons, deletePerson }) => {
  return (
    <ul style={{ listStyleType: 'none', padding: 0 }}>
      {filteredPersons.map(person => (
        <li key={person.id}>
          {person.name} {person.number}{" "}
          <button onClick={() => deletePerson(person.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}   

export default Persons