import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDiveContext } from '../context/DiveContext'
import { Plus, Pencil, Trash2, Fish, Search, Filter, X } from 'lucide-react'

function DiveLog() {
  const { dives, deleteDive } = useDiveContext()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    diveType: '',
    minDepth: '',
    maxDepth: '',
    dateFrom: '',
    dateTo: '',
  })

  const filteredDives = dives.filter(dive => {
    // Search term filter
    if (searchTerm && !dive.location.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !dive.marineLife?.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !dive.buddy?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    // Dive type filter
    if (filters.diveType && dive.diveType !== filters.diveType) return false
    // Depth filters
    if (filters.minDepth && dive.maxDepth < parseFloat(filters.minDepth)) return false
    if (filters.maxDepth && dive.maxDepth > parseFloat(filters.maxDepth)) return false
    // Date filters
    if (filters.dateFrom && dive.date < filters.dateFrom) return false
    if (filters.dateTo && dive.date > filters.dateTo) return false
    return true
  })

  const sortedDives = [...filteredDives].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  const clearFilters = () => {
    setFilters({ diveType: '', minDepth: '', maxDepth: '', dateFrom: '', dateTo: '' })
    setSearchTerm('')
  }

  const hasActiveFilters = searchTerm || Object.values(filters).some(v => v !== '')

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const handleDelete = (id: string) => {
    deleteDive(id)
    setDeleteId(null)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dive Log</h1>
        <p>Your complete diving history</p>
      </div>

      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Link to="/add-dive" className="btn btn-primary">
          <Plus size={18} /> Log New Dive
        </Link>
        
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search dives..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input search-input"
          />
        </div>

        <button 
          onClick={() => setShowFilters(!showFilters)} 
          className={`btn btn-secondary ${hasActiveFilters ? 'active' : ''}`}
        >
          <Filter size={18} /> Filters {hasActiveFilters && `(active)`}
        </button>

        {hasActiveFilters && (
          <button onClick={clearFilters} className="btn btn-secondary">
            <X size={18} /> Clear
          </button>
        )}
      </div>

      {showFilters && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Dive Type</label>
              <select
                className="form-select"
                value={filters.diveType}
                onChange={(e) => setFilters(f => ({ ...f, diveType: e.target.value }))}
              >
                <option value="">All Types</option>
                <option value="recreational">Recreational</option>
                <option value="deep">Deep Dive</option>
                <option value="night">Night Dive</option>
                <option value="drift">Drift Dive</option>
                <option value="wreck">Wreck Dive</option>
                <option value="cave">Cave Dive</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Min Depth (m)</label>
              <input
                type="number"
                className="form-input"
                placeholder="0"
                value={filters.minDepth}
                onChange={(e) => setFilters(f => ({ ...f, minDepth: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Max Depth (m)</label>
              <input
                type="number"
                className="form-input"
                placeholder="40"
                value={filters.maxDepth}
                onChange={(e) => setFilters(f => ({ ...f, maxDepth: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-input"
                value={filters.dateFrom}
                onChange={(e) => setFilters(f => ({ ...f, dateFrom: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-input"
                value={filters.dateTo}
                onChange={(e) => setFilters(f => ({ ...f, dateTo: e.target.value }))}
              />
            </div>
          </div>
        </div>
      )}

      {sortedDives.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <Fish size={48} strokeWidth={1.5} />
            <p>{hasActiveFilters ? 'No dives match your filters.' : 'No dives logged yet. Start tracking your underwater adventures!'}</p>
            {!hasActiveFilters && (
              <Link to="/add-dive" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Log Your First Dive
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="dive-list">
            {sortedDives.map((dive) => (
              <div key={dive.id} className="dive-item">
                <div className="dive-info">
                  <span className="dive-location">{dive.location}</span>
                  <span className="dive-date">
                    {formatDate(dive.date)} • {dive.diveType}
                  </span>
                  {dive.marineLife && (
                    <span className="dive-date" style={{ marginTop: '0.25rem' }}>
                      <Fish size={14} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
                      {dive.marineLife}
                    </span>
                  )}
                </div>
                <div className="dive-stats">
                  <div className="dive-stat">
                    <div className="value">{dive.maxDepth}m</div>
                    <div className="label">Max Depth</div>
                  </div>
                  <div className="dive-stat">
                    <div className="value">{dive.duration}min</div>
                    <div className="label">Duration</div>
                  </div>
                  {dive.waterTemp && (
                    <div className="dive-stat">
                      <div className="value">{dive.waterTemp}°C</div>
                      <div className="label">Water Temp</div>
                    </div>
                  )}
                  {dive.visibility && (
                    <div className="dive-stat">
                      <div className="value">{dive.visibility}m</div>
                      <div className="label">Visibility</div>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link to={`/add-dive/${dive.id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                    <Pencil size={16} /> Edit
                  </Link>
                  <button
                    onClick={() => setDeleteId(dive.id)}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem 1rem', background: 'rgba(239, 68, 68, 0.2)', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#f87171' }}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Delete Dive</h2>
            <p>Are you sure you want to delete this dive? This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteId(null)} className="btn btn-secondary">
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="btn btn-primary"
                style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DiveLog
