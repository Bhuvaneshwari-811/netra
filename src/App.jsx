
import { useState, useEffect } from 'react'

function App() {
  // Live Clock
  const [time, setTime] = useState(new Date())

  // Rover Search
  const [search, setSearch] = useState('')

  // Selected Rover
  const [selectedRover, setSelectedRover] = useState('R-01')

  // Rover Data
  const [rovers] = useState([
    { id: 'R-01', zone: 'Library', status: 'Online', battery: 88, temp: 32, sonar: 120, speed: 1.4 },
    { id: 'R-02', zone: 'Admin Block', status: 'Online', battery: 78, temp: 35, sonar: 95, speed: 0.9 },
    { id: 'R-03', zone: 'R&D Block', status: 'Online', battery: 65, temp: 38, sonar: 140, speed: 1.5 },
    { id: 'R-04', zone: 'Hostel Gate', status: 'Online', battery: 84, temp: 33, sonar: 110, speed: 1.1 },
    { id: 'R-05', zone: 'Food Court', status: 'Online', battery: 48, temp: 41, sonar: 75, speed: 0.7 },
    { id: 'R-06', zone: 'Sports Arena', status: 'Online', battery: 89, temp: 31, sonar: 160, speed: 1.3 }
  ])

  // Update Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Search Filter
  const filteredRovers = rovers.filter((rover) => {
    const value = search.toLowerCase().trim()

    return (
      rover.id.toLowerCase().includes(value) ||
      rover.zone.toLowerCase().includes(value) ||
      rover.id.toLowerCase().replace('r-', '') === value
    )
  })

  // Average Battery
  const averageBattery = Math.round(
    rovers.reduce((total, rover) => total + rover.battery, 0) / rovers.length
  )

  // Selected Rover Details
  const activeRover = rovers.find(
    (rover) => rover.id === selectedRover
  )

  return (
    <>
      {/* HEADER */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">N</div>
          <div>
            <h1>NETRA</h1>
            <p>ROBOT MISSION CONTROL</p>
          </div>
        </div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <div className="header-right">
          <span className="online-dot"></span>
          <span>SYSTEM ONLINE</span>
          <strong id="clock">{time.toLocaleTimeString()}</strong>
          <button onClick={() => alert('Mission dispatch feature coming soon!')}>
            + Dispatch Mission
          </button>
        </div>
      </header>

      <main className="page">

        {/* STATUS CARDS */}
        <section className="rstatus-grid">
          <article className="rstatus-card">
            <span>ROVER ONLINE</span>
            <h2>{rovers.filter(r => r.status === 'Online').length} / 6</h2>
            <p>Active rover units</p>
          </article>

          <article className="rstatus-card">
            <span>AVERAGE BATTERY</span>
            <h2>{averageBattery}%</h2>
            <p>Fleet battery level</p>
          </article>

          <article className="rstatus-card" id="alerts">
            <span>OPEN ALERTS</span>
            <h2>{rovers.filter(r => r.battery < 50).length}</h2>
            <p>Requires attention</p>
          </article>

          <article className="rstatus-card">
            <span>DISTANCE TODAY</span>
            <h2>14.3 km</h2>
            <p>Total simulated distance</p>
          </article>
        </section>

        {/* DASHBOARD HEADING */}
        <section id="dashboard" className="section-heading">
          <div>
            <h2>Fleet Overview</h2>
            <p>Monitor all campus rover activities</p>
          </div>

          <span className="live-tag">● LIVE MONITORING</span>
        </section>

        {/* FLEET MANAGEMENT */}
        <section className="panel" id="fleet">
          <div className="panel-title">
            <div>
              <h2>Fleet Management</h2>
              <p>Campus rover information</p>
            </div>

            <input
              type="search"
              id="rover-search"
              placeholder="Search rover or zone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Rover ID</th>
                  <th>Zone</th>
                  <th>Status</th>
                  <th>Battery</th>
                  <th>Temperature</th>
                  <th>Sonar Distance</th>
                  <th>Speed</th>
                </tr>
              </thead>

              <tbody>
                {filteredRovers.map((rover) => (
                  <tr
                    key={rover.id}
                    className={
                      selectedRover === rover.id ? 'selected-row' : ''
                    }
                    onClick={() => setSelectedRover(rover.id)}
                  >
                    <td>{rover.id}</td>
                    <td>{rover.zone}</td>
                    <td>{rover.status}</td>
                    <td>{rover.battery}%</td>
                    <td>{rover.temp}°C</td>
                    <td>{rover.sonar} cm</td>
                    <td>{rover.speed} m/s</td>
                  </tr>
                ))}

                {filteredRovers.length === 0 && (
                  <tr>
                    <td colSpan="7">No rover found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="table-note">
            Sample rover data for layout demonstration
          </p>
        </section>

        {/* SELECTED ROVER DETAILS */}
        <section className="panel" id="telemetry">
          <div className="panel-title">
            <div>
              <h2>Selected Rover Details</h2>
              <p>Currently selected rover information</p>
            </div>
            <span className="live-tag">● {activeRover?.status}</span>
          </div>

          {activeRover && (
            <div className="rstatus-grid">
              <article className="rstatus-card">
                <span>ROVER ID</span>
                <h2>{activeRover.id}</h2>
                <p>{activeRover.zone}</p>
              </article>

              <article className="rstatus-card">
                <span>BATTERY LEVEL</span>
                <h2>{activeRover.battery}%</h2>
                <p>Current battery</p>
              </article>

              <article className="rstatus-card">
                <span>TEMPERATURE</span>
                <h2>{activeRover.temp}°C</h2>
                <p>Rover temperature</p>
              </article>

              <article className="rstatus-card">
                <span>SONAR DISTANCE</span>
                <h2>{activeRover.sonar} cm</h2>
                <p>Obstacle distance</p>
              </article>
            </div>
          )}

          {activeRover && (
            <p className="table-note">
              Current Speed: {activeRover.speed} m/s
            </p>
          )}
        </section>

      </main>
    </>
  )
}

export default App
