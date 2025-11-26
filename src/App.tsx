import { Routes, Route } from 'react-router-dom'
import { DiveProvider } from './context/DiveContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import DiveLog from './pages/DiveLog'
import AddDive from './pages/AddDive'
import DiveSites from './pages/DiveSites'
import Equipment from './pages/Equipment'
import Profile from './pages/Profile'
import './App.css'

function App() {
  return (
    <DiveProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="log" element={<DiveLog />} />
          <Route path="add-dive" element={<AddDive />} />
          <Route path="add-dive/:id" element={<AddDive />} />
          <Route path="sites" element={<DiveSites />} />
          <Route path="equipment" element={<Equipment />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </DiveProvider>
  )
}

export default App
