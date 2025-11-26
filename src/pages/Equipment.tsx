import { useDiveContext } from '../context/DiveContext'

function Equipment() {
  const { equipment } = useDiveContext()

  const getEquipmentIcon = (type: string) => {
    const icons: Record<string, string> = {
      bcd: '🎽',
      regulator: '🫁',
      mask: '🥽',
      fins: '🦶',
      wetsuit: '🧥',
      computer: '⌚',
      light: '🔦',
      knife: '🔪',
      other: '🔧',
    }
    return icons[type] || '🔧'
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Equipment</h1>
        <p>Manage and track your diving gear</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <button className="btn btn-primary">➕ Add Equipment</button>
      </div>

      <div className="equipment-grid">
        {equipment.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🎽</div>
            <p>No equipment added yet. Start tracking your gear!</p>
          </div>
        ) : (
          equipment.map((item) => (
            <div key={item.id} className="equipment-card">
              <div className="equipment-icon">{getEquipmentIcon(item.type)}</div>
              <h3 className="equipment-name">{item.name}</h3>
              <p className="equipment-details">
                {item.brand && item.model ? `${item.brand} ${item.model}` : item.model || item.brand || 'No details'}
              </p>
              <p className="equipment-details">Last Service: {item.lastServiceDate || 'N/A'}</p>
              <span className={`equipment-status ${item.status}`}>
                {item.status === 'good' ? '✓ Good Condition' : '⚠ Needs Service'}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Equipment
