import { useState } from 'react'
import './App.css'
import { fetchRandomDog } from './dogApi'

const ATTRIBUTES = [
  { type: 'breed', label: 'Breed', clickable: true },
  { type: 'origin', label: 'Origin', clickable: true },
  { type: 'temperament', label: 'Temperament', clickable: false },
  { type: 'lifeSpan', label: 'Life Span', clickable: false },
]

function App() {
  const [dog, setDog] = useState(null)
  const [banList, setBanList] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const isBanned = (type, value) =>
    banList.some((ban) => ban.type === type && ban.value === value)

  const toggleBan = (type, value) => {
    setBanList((prev) =>
      isBanned(type, value)
        ? prev.filter((ban) => !(ban.type === type && ban.value === value))
        : [...prev, { type, value }],
    )
  }

  const handleDiscover = async () => {
    setLoading(true)
    setError(null)
    try {
      const newDog = await fetchRandomDog(banList)
      setDog(newDog)
      setHistory((prev) => [newDog, ...prev])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🐾 Veni Vici!</h1>
        <p>Discover random dog breeds. Click an attribute to ban it.</p>
      </header>

      <main>
        <section className="discover-panel">
          <button
            type="button"
            className="discover-btn"
            onClick={handleDiscover}
            disabled={loading}
          >
            {loading ? 'Fetching...' : 'Discover'}
          </button>

          {error && <p className="error">{error}</p>}

          {dog && (
            <div className="dog-card">
              <img src={dog.imageUrl} alt={dog.breed} className="dog-img" />
              <ul className="attributes">
                {ATTRIBUTES.map(({ type, label, clickable }) => {
                  const value = dog[type]
                  const banned = clickable && isBanned(type, value)
                  return (
                    <li
                      key={type}
                      className={[
                        'attribute',
                        clickable ? 'clickable' : '',
                        banned ? 'banned' : '',
                      ].join(' ')}
                      onClick={clickable ? () => toggleBan(type, value) : undefined}
                    >
                      <strong>{label}:</strong> {value}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </section>

        <section className="ban-list-panel">
          <h2>Ban List</h2>
          {banList.length === 0 ? (
            <p className="empty">No banned attributes yet.</p>
          ) : (
            <ul className="ban-list">
              {banList.map((ban) => (
                <li
                  key={`${ban.type}-${ban.value}`}
                  className="ban-chip"
                  onClick={() => toggleBan(ban.type, ban.value)}
                >
                  {ban.value} <span className="remove">&times;</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="history-panel">
          <h2>History ({history.length})</h2>
          {history.length === 0 ? (
            <p className="empty">No dogs discovered yet.</p>
          ) : (
            <ul className="history-list">
              {history.map((item, index) => (
                <li key={`${item.id}-${index}`} className="history-item">
                  <img src={item.imageUrl} alt={item.breed} />
                  <span>{item.breed}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
