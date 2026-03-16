import { useState } from 'react'
import { motion } from 'framer-motion'

export default function WelcomeScreen({ onSubmit, initialName }) {
  const [name, setName] = useState(initialName || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) onSubmit(name.trim())
  }

  return (
    <motion.div
      className="screen welcome-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="course-badge">CMU-Q 70-387</div>

      <h1 className="app-title">The Platform Strategist</h1>
      <p className="app-subtitle">
        An interactive strategy simulation for<br />
        Strategy for High-Tech Products and Services
      </p>

      <form onSubmit={handleSubmit}>
        <div className="name-input-group">
          <input
            className="name-input"
            type="text"
            placeholder="Enter your name to begin..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            maxLength={50}
          />
          <button className="btn-primary" type="submit" disabled={!name.trim()}>
            Begin
          </button>
        </div>
      </form>

      <p className="professor-credit">
        Prof. Hussein Fadlallah<br />
        Carnegie Mellon University in Qatar
      </p>
    </motion.div>
  )
}
