import { useState } from 'react'

function Detyrat({ biznesi, ruajDetyrat }) {
  const [teksti, setTeksti] = useState('')
  const [afati, setAfati] = useState('')
  const detyrat = biznesi.detyrat || []

  const shto = (e) => {
    e.preventDefault()
    if (!teksti.trim()) return
    ruajDetyrat(biznesi.id, [...detyrat, { id: Date.now(), teksti, afati, kryer: false }])
    setTeksti('')
    setAfati('')
  }

  const ndrro = (id) => {
    ruajDetyrat(biznesi.id, detyrat.map((d) => (d.id === id ? { ...d, kryer: !d.kryer } : d)))
  }

  return (
    <div>
      <h3>Tasks</h3>
      <form onSubmit={shto}>
        <input placeholder="E.g. Call about the offer" value={teksti} onChange={(e) => setTeksti(e.target.value)} />
        <input type="date" value={afati} onChange={(e) => setAfati(e.target.value)} />
        <button type="submit">Add task</button>
      </form>
      <ul>
        {detyrat.map((d) => (
          <li key={d.id}>
            <label>
              <input type="checkbox" checked={d.kryer} onChange={() => ndrro(d.id)} />
              {d.kryer ? <s>{d.teksti}</s> : d.teksti} {d.afati && `(due: ${d.afati})`}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Detyrat