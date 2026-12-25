import { useState, useEffect } from 'react'
import { bizneset } from './data'
import Profili from './Profili'
import Detyrat from './Detyrat'
import './App.css'

const fazat = ['New lead', 'In discussion', 'Offer sent', 'Contracted']
const sektoret = ['Agriculture', 'Manufacturing', 'Services', 'Trade', 'IT']
const komunat = ['Pristina', 'Prizren', 'Peja', 'Ferizaj', 'Gjilan', 'Gjakova', 'Mitrovica']
const bosh = { emri: '', sektori: '', komuna: '', kontakti: '', faza: fazat[0] }

function App() {
  const [lista, setLista] = useState(() => {
    const ruajtura = localStorage.getItem('businesses')
    return ruajtura ? JSON.parse(ruajtura) : bizneset
  })
  const [forma, setForma] = useState(bosh)
  const [kerkimi, setKerkimi] = useState('')
  const [zgjedhurId, setZgjedhurId] = useState(null)

  useEffect(() => {
    localStorage.setItem('businesses', JSON.stringify(lista))
  }, [lista])

  const teFiltruara = lista.filter((b) =>
    b.emri.toLowerCase().includes(kerkimi.toLowerCase())
  )
  const zgjedhur = lista.find((b) => b.id === zgjedhurId)
  const teHapura = lista.flatMap((b) =>
    (b.detyrat || [])
      .filter((d) => !d.kryer)
      .map((d) => ({ ...d, biznesiId: b.id, biznesi: b.emri }))
  )

  const ndrysho = (e) => {
    setForma({ ...forma, [e.target.name]: e.target.value })
  }

  const shto = (e) => {
    e.preventDefault()
    const emri = forma.emri.trim()
    if (!emri) return
    const ekziston = lista.some(
      (b) => b.emri.trim().toLowerCase() === emri.toLowerCase() && b.komuna === forma.komuna
    )
    if (ekziston) {
      window.alert('This business already exists in this city.')
      return
    }
    setLista([...lista, { ...forma, emri, id: Date.now() }])
    setForma(bosh)
  }

  const perditeso = (id, ndryshimet) => {
    setLista(lista.map((b) => (b.id === id ? { ...b, ...ndryshimet } : b)))
  }

  const shtoShenim = (id, teksti) => {
    const shenimi = { id: Date.now(), data: new Date().toLocaleDateString('en-GB'), teksti }
    const biznesi = lista.find((b) => b.id === id)
    perditeso(id, { historiku: [shenimi, ...(biznesi.historiku || [])] })
  }

  const fshij = (id) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      setLista(lista.filter((b) => b.id !== id))
    }
  }

  return (
    <div>
      <h1>Businesses</h1>

      <h3>Open tasks: {teHapura.length}</h3>
      <ul>
        {teHapura.map((d) => (
          <li key={d.id}>
            <button onClick={() => setZgjedhurId(d.biznesiId)}>{d.biznesi}</button>{' '}
            {d.teksti} {d.afati && `(due: ${d.afati})`}
          </li>
        ))}
      </ul>

      <form onSubmit={shto}>
        <input name="emri" placeholder="Business name" value={forma.emri} onChange={ndrysho} required />
        <select name="sektori" value={forma.sektori} onChange={ndrysho} required>
          <option value="">Select sector</option>
          {sektoret.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="komuna" value={forma.komuna} onChange={ndrysho} required>
          <option value="">Select city</option>
          {komunat.map((k) => <option key={k}>{k}</option>)}
        </select>
        <input name="kontakti" placeholder="Contact person" value={forma.kontakti} onChange={ndrysho} />
        <button type="submit">Add</button>
      </form>
      <br />

      <input placeholder="Search business" value={kerkimi} onChange={(e) => setKerkimi(e.target.value)} />
      <br />
      <br />

      <table>
        <thead>
          <tr>
            <th>Business</th>
            <th>Sector</th>
            <th>City</th>
            <th>Contact</th>
            <th>Stage</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teFiltruara.map((b) => (
            <tr key={b.id}>
              <td><button onClick={() => setZgjedhurId(b.id)}>{b.emri}</button></td>
              <td>{b.sektori}</td>
              <td>{b.komuna}</td>
              <td>{b.kontakti}</td>
              <td>
                <select value={b.faza} onChange={(e) => perditeso(b.id, { faza: e.target.value })}>
                  {fazat.map((f) => <option key={f}>{f}</option>)}
                </select>
              </td>
              <td><button onClick={() => fshij(b.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>

             {kerkimi && teFiltruara.length === 0 && (
        <div className="not-found">
          <strong>Business "{kerkimi}" does not exist.</strong>
          <span>Check the spelling or add it using the form above.</span>
          <button onClick={() => setKerkimi('')}>Clear search</button>
        </div>
      )}

      {zgjedhur && (
        <div key={zgjedhur.id}>
          <Profili biznesi={zgjedhur} shtoShenim={shtoShenim} mbyll={() => setZgjedhurId(null)} />
          <Detyrat biznesi={zgjedhur} ruajDetyrat={(id, detyrat) => perditeso(id, { detyrat })} />
        </div>
      )}
    </div>
  )
}

export default App