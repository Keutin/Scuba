import { Link } from 'react-router-dom'
import { useDiveContext } from '../context/DiveContext'
import { Waves, Clock, Ruler, MapPin, Fish } from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts'

function Dashboard() {
  const { dives, statistics } = useDiveContext()

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const stats = [
    { icon: <Waves size={28} />, value: statistics.totalDives.toString(), label: 'Total Dives' },
    { icon: <Clock size={28} />, value: formatTime(statistics.totalBottomTime), label: 'Total Bottom Time' },
    { icon: <Ruler size={28} />, value: `${statistics.maxDepth}m`, label: 'Max Depth' },
    { icon: <MapPin size={28} />, value: statistics.totalSites.toString(), label: 'Dive Sites' },
  ]

  const recentDives = [...dives]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  // Prepare chart data
  const depthChartData = [...dives]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-10)
    .map(dive => ({
      date: new Date(dive.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      depth: dive.maxDepth,
      duration: dive.duration,
    }))

  const diveTypeData = dives.reduce((acc, dive) => {
    const existing = acc.find(item => item.name === dive.diveType)
    if (existing) {
      existing.value++
    } else {
      acc.push({ name: dive.diveType, value: 1 })
    }
    return acc
  }, [] as { name: string; value: number }[])

  const COLORS = ['#4fc3f7', '#29b6f6', '#03a9f4', '#039be5', '#0288d1', '#0277bd']

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, diver! Here's your diving overview.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="icon">{stat.icon}</div>
            <div className="value">{stat.value}</div>
            <div className="label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Dives</h2>
          <Link to="/log" className="btn btn-secondary">View All</Link>
        </div>
        <div className="dive-list">
          {recentDives.length === 0 ? (
            <div className="empty-state">
              <Fish size={48} strokeWidth={1.5} />
              <p>No dives logged yet. Start by adding your first dive!</p>
            </div>
          ) : (
            recentDives.map((dive) => (
              <div key={dive.id} className="dive-item">
                <div className="dive-info">
                  <span className="dive-location">{dive.location}</span>
                  <span className="dive-date">{formatDate(dive.date)}</span>
                </div>
                <div className="dive-stats">
                  <div className="dive-stat">
                    <div className="value">{dive.maxDepth}m</div>
                    <div className="label">Depth</div>
                  </div>
                  <div className="dive-stat">
                    <div className="value">{dive.duration}min</div>
                    <div className="label">Duration</div>
                  </div>
                  {dive.waterTemp && (
                    <div className="dive-stat">
                      <div className="value">{dive.waterTemp}°C</div>
                      <div className="label">Temp</div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Charts Section */}
      {dives.length > 0 && (
        <div className="charts-grid">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Depth History</h2>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={depthChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} unit="m" />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#0d2137', 
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="depth" 
                    stroke="#4fc3f7" 
                    fill="rgba(79, 195, 247, 0.3)" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Duration Trends</h2>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={depthChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} unit="min" />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#0d2137', 
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="duration" fill="#4fc3f7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Dive Types</h2>
            </div>
            <div className="chart-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={diveTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {diveTypeData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: '#0d2137', 
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
