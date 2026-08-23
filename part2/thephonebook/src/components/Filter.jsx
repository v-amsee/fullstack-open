const Filter =({ newfilter, setFilter }) => {
  return (
    <div>
      filter shown with <input value={newfilter} onChange={(e) => setFilter(e.target.value)} />
    </div>
  )
}

export default Filter