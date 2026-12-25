import { useState } from 'react'

function Profili({ biznesi, shtoShenim, mbyll }) {
  const [teksti, setTeksti] = useState('')
  const historiku = biznesi.historiku || []

  const ruaj = (e) => {
    e.preventDefault()
    if (!teksti.trim()) return
    shtoShenim(biznesi.id, teksti)
    setTeksti('')
  }

  return (
    <div>
      <h2>{biznesi.emri}</h2>
      <p>Contact: {biznesi.kontakti} | Stage: {biznesi.faza}</p>

      <form onSubmit={ruaj}>
        <input placeholder="E.g. Called, asked for an offer" value={teksti} onChange={(e) => setTeksti(e.target.value)} />
        <button type="submit">Add note</button>
      </form>

      <ul>
        {historiku.map((h) => (
          <li key={h.id}>{h.data}: {h.teksti}</li>
        ))}
      </ul>

      <button onClick={mbyll}>Close</button>
    </div>
  )
}

export default Profili