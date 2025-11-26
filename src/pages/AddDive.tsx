import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDiveContext } from '../context/DiveContext'
import { Dive } from '../types'
import { Save, X, AlertCircle } from 'lucide-react'

interface FormErrors {
  date?: string
  location?: string
  maxDepth?: string
  duration?: string
  waterTemp?: string
  visibility?: string
}

function AddDive() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const { addDive, updateDive, getDiveById } = useDiveContext()
  const isEditing = Boolean(id)

  const [formData, setFormData] = useState({
    date: '',
    location: '',
    diveType: 'recreational' as Dive['diveType'],
    maxDepth: '',
    duration: '',
    waterTemp: '',
    visibility: '',
    buddy: '',
    equipment: '',
    notes: '',
    marineLife: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (id) {
      const dive = getDiveById(id)
      if (dive) {
        setFormData({
          date: dive.date,
          location: dive.location,
          diveType: dive.diveType,
          maxDepth: dive.maxDepth.toString(),
          duration: dive.duration.toString(),
          waterTemp: dive.waterTemp?.toString() || '',
          visibility: dive.visibility?.toString() || '',
          buddy: dive.buddy || '',
          equipment: dive.equipment || '',
          notes: dive.notes || '',
          marineLife: dive.marineLife || '',
        })
      }
    }
  }, [id, getDiveById])

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'date':
        if (!value) return 'Date is required'
        if (new Date(value) > new Date()) return 'Date cannot be in the future'
        break
      case 'location':
        if (!value.trim()) return 'Location is required'
        if (value.trim().length < 3) return 'Location must be at least 3 characters'
        break
      case 'maxDepth':
        if (!value) return 'Max depth is required'
        const depth = parseFloat(value)
        if (isNaN(depth) || depth <= 0) return 'Depth must be a positive number'
        if (depth > 100) return 'Depth seems too deep (max 100m for recreational)'
        break
      case 'duration':
        if (!value) return 'Duration is required'
        const duration = parseFloat(value)
        if (isNaN(duration) || duration <= 0) return 'Duration must be a positive number'
        if (duration > 180) return 'Duration seems too long (max 180 minutes)'
        break
      case 'waterTemp':
        if (value) {
          const temp = parseFloat(value)
          if (isNaN(temp)) return 'Temperature must be a number'
          if (temp < 0 || temp > 40) return 'Temperature should be between 0°C and 40°C'
        }
        break
      case 'visibility':
        if (value) {
          const vis = parseFloat(value)
          if (isNaN(vis) || vis < 0) return 'Visibility must be a positive number'
          if (vis > 60) return 'Visibility seems too high (max 60m)'
        }
        break
    }
    return undefined
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    const fields = ['date', 'location', 'maxDepth', 'duration', 'waterTemp', 'visibility']
    
    fields.forEach(field => {
      const error = validateField(field, formData[field as keyof typeof formData])
      if (error) {
        newErrors[field as keyof FormErrors] = error
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const error = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Mark all fields as touched
    setTouched({ date: true, location: true, maxDepth: true, duration: true, waterTemp: true, visibility: true })
    
    if (!validateForm()) {
      return
    }
    
    const diveData = {
      date: formData.date,
      location: formData.location,
      diveType: formData.diveType,
      maxDepth: parseFloat(formData.maxDepth),
      duration: parseFloat(formData.duration),
      waterTemp: formData.waterTemp ? parseFloat(formData.waterTemp) : undefined,
      visibility: formData.visibility ? parseFloat(formData.visibility) : undefined,
      buddy: formData.buddy || undefined,
      equipment: formData.equipment || undefined,
      notes: formData.notes || undefined,
      marineLife: formData.marineLife || undefined,
    }

    if (isEditing && id) {
      updateDive(id, diveData)
    } else {
      addDive(diveData)
    }
    
    navigate('/log')
  }

  const getFieldClass = (fieldName: string) => {
    if (touched[fieldName] && errors[fieldName as keyof FormErrors]) {
      return 'form-input error'
    }
    return 'form-input'
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{isEditing ? 'Edit Dive' : 'Log New Dive'}</h1>
        <p>{isEditing ? 'Update the details of your dive' : 'Record the details of your dive'}</p>
      </div>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input
                type="date"
                name="date"
                className={getFieldClass('date')}
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.date && errors.date && (
                <span className="form-error"><AlertCircle size={14} /> {errors.date}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Dive Type</label>
              <select
                name="diveType"
                className="form-select"
                value={formData.diveType}
                onChange={handleChange}
              >
                <option value="recreational">Recreational</option>
                <option value="deep">Deep Dive</option>
                <option value="night">Night Dive</option>
                <option value="drift">Drift Dive</option>
                <option value="wreck">Wreck Dive</option>
                <option value="cave">Cave Dive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location / Dive Site *</label>
            <input
              type="text"
              name="location"
              className={getFieldClass('location')}
              placeholder="e.g., Blue Hole, Belize"
              value={formData.location}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.location && errors.location && (
              <span className="form-error"><AlertCircle size={14} /> {errors.location}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Max Depth (meters) *</label>
              <input
                type="number"
                name="maxDepth"
                className={getFieldClass('maxDepth')}
                placeholder="e.g., 18"
                value={formData.maxDepth}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.maxDepth && errors.maxDepth && (
                <span className="form-error"><AlertCircle size={14} /> {errors.maxDepth}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Duration (minutes) *</label>
              <input
                type="number"
                name="duration"
                className={getFieldClass('duration')}
                placeholder="e.g., 45"
                value={formData.duration}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.duration && errors.duration && (
                <span className="form-error"><AlertCircle size={14} /> {errors.duration}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Water Temperature (°C)</label>
              <input
                type="number"
                name="waterTemp"
                className={getFieldClass('waterTemp')}
                placeholder="e.g., 26"
                value={formData.waterTemp}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.waterTemp && errors.waterTemp && (
                <span className="form-error"><AlertCircle size={14} /> {errors.waterTemp}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Visibility (meters)</label>
              <input
                type="number"
                name="visibility"
                className={getFieldClass('visibility')}
                placeholder="e.g., 20"
                value={formData.visibility}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.visibility && errors.visibility && (
                <span className="form-error"><AlertCircle size={14} /> {errors.visibility}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Dive Buddy</label>
            <input
              type="text"
              name="buddy"
              className="form-input"
              placeholder="Name of your dive buddy"
              value={formData.buddy}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Equipment Used</label>
            <input
              type="text"
              name="equipment"
              className="form-input"
              placeholder="e.g., 12L tank, 5mm wetsuit, etc."
              value={formData.equipment}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Marine Life Observed</label>
            <textarea
              name="marineLife"
              className="form-textarea"
              placeholder="What did you see? (e.g., sea turtles, reef sharks, colorful corals...)"
              value={formData.marineLife}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              name="notes"
              className="form-textarea"
              placeholder="Any additional notes about the dive..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary">
              <Save size={18} /> {isEditing ? 'Update Dive' : 'Save Dive'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/log')}>
              <X size={18} /> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddDive
