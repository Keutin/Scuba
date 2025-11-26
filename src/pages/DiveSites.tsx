import { useDiveContext } from '../context/DiveContext'

function DiveSites() {
  const { diveSites } = useDiveContext()

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dive Sites</h1>
        <p>Explore popular diving destinations</p>
      </div>

      <div className="sites-grid">
        {diveSites.map((site) => (
          <div key={site.id} className="site-card">
            <div className="site-image">
              🏝️
            </div>
            <div className="site-content">
              <h3 className="site-name">{site.name}</h3>
              <p className="site-location">📍 {site.location} • Max Depth: {site.maxDepth}</p>
              <div className="site-tags">
                {site.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DiveSites
