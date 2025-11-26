import { useDiveContext } from '../context/DiveContext'

function Profile() {
  const { certifications, user, statistics } = useDiveContext()

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Profile</h1>
        <p>Your diver profile and certifications</p>
      </div>

      <div className="profile-header">
        <div className="profile-avatar">🤿</div>
        <div className="profile-info">
          <h2>{user?.name || 'Diver'}</h2>
          <span className="certification">{user?.certificationLevel || 'Open Water Diver'}</span>
          <p className="member-since">Member since {user?.memberSince ? formatDate(user.memberSince) : 'Unknown'}</p>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="value">{statistics.totalDives}</div>
          <div className="label">Total Dives</div>
        </div>
        <div className="stat-card">
          <div className="value">{formatTime(statistics.totalBottomTime)}</div>
          <div className="label">Total Bottom Time</div>
        </div>
        <div className="stat-card">
          <div className="value">{statistics.maxDepth}m</div>
          <div className="label">Max Depth</div>
        </div>
        <div className="stat-card">
          <div className="value">{statistics.totalCountries}</div>
          <div className="label">Countries Dived</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🎓 Certifications</h2>
          <button className="btn btn-secondary">Add Certification</button>
        </div>
        <div className="certifications-list">
          {certifications.map((cert) => (
            <div key={cert.id} className="certification-item">
              <span className="icon">📜</span>
              <div>
                <div className="name">{cert.name}</div>
                <div className="date">{cert.agency} • {formatDate(cert.issueDate)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
