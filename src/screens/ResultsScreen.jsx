import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Radar, ResponsiveContainer
} from 'recharts'
import { dimensionLabels, getProfile } from '../profiles'
import scenarios from '../scenarios'

function CustomAngleAxis({ payload, x, y, cx, cy, ...rest }) {
  const dim = dimensionLabels[payload.index]
  if (!dim) return null
  const dx = x - cx
  const dy = y - cy
  const dist = 18
  const nx = x + (dx / Math.sqrt(dx * dx + dy * dy)) * dist
  const ny = y + (dy / Math.sqrt(dx * dx + dy * dy)) * dist
  const anchor = Math.abs(dx) < 5 ? 'middle' : dx > 0 ? 'start' : 'end'

  return (
    <g>
      <text
        x={nx} y={ny - 8}
        textAnchor={anchor}
        fill="#e8ecf4"
        fontSize={11}
        fontWeight={600}
        fontFamily="Inter, sans-serif"
      >
        {dim.label}
      </text>
      <text
        x={nx} y={ny + 6}
        textAnchor={anchor}
        fill="#5a6a8a"
        fontSize={9}
        fontFamily="JetBrains Mono, monospace"
      >
        {dim.low} / {dim.high}
      </text>
    </g>
  )
}

export default function ResultsScreen({ playerName, scores, choices, onRestart }) {
  const [copied, setCopied] = useState(false)
  const profile = getProfile(scores)

  const radarData = dimensionLabels.map((dim, i) => ({
    dimension: dim.label,
    value: scores[i],
    fullMark: 100,
  }))

  const profileColor = profile.isGradient ? '#8b5cf6' : profile.color

  const handleShare = () => {
    const dimText = dimensionLabels.map((d, i) => {
      const val = scores[i]
      const side = val < 50 ? d.low : val > 50 ? d.high : 'Balanced'
      return `  ${d.label}: ${val}/100 (${side})`
    }).join('\n')

    const choiceText = choices.map((c, i) => {
      const scenario = scenarios.find(s => s.id === c.scenarioId)
      return `  ${i + 1}. ${scenario?.title}: ${c.label}`
    }).join('\n')

    const text = [
      `THE PLATFORM STRATEGIST -- Results`,
      `CMU-Q 70-387 | Strategy for High-Tech Products and Services`,
      ``,
      `Student: ${playerName}`,
      `Profile: ${profile.name}`,
      ``,
      `STRATEGIC DIMENSIONS:`,
      dimText,
      ``,
      `NARRATIVE: ${profile.narrative}`,
      ``,
      `BLIND SPOT: ${profile.blindSpot}`,
      ``,
      `REAL-WORLD PARALLEL: ${profile.parallel}`,
      ``,
      `CHOICES:`,
      choiceText,
    ].join('\n')

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  const getDimensionFill = (value) => {
    if (value >= 50) {
      return {
        left: '50%',
        width: `${value - 50}%`,
        background: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
      }
    }
    return {
      left: `${value}%`,
      width: `${50 - value}%`,
      background: 'linear-gradient(90deg, #06b6d4, #22d3ee)',
    }
  }

  return (
    <motion.div
      className="screen results-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="results-header">
        <div className="results-label">Strategic Profile Report</div>
        <div className="results-name">{playerName}</div>
        <h1 className="profile-title" style={{ color: profileColor }}>
          {profile.name}
        </h1>
        <div className="profile-parallel">Real-world parallel: {profile.parallel}</div>
      </div>

      {/* Radar Chart */}
      <div className="radar-section">
        <ResponsiveContainer width="100%" height={380}>
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="65%">
            <PolarGrid stroke="#2a3550" strokeWidth={0.5} />
            <PolarAngleAxis
              dataKey="dimension"
              tick={<CustomAngleAxis />}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Strategy"
              dataKey="value"
              stroke={profileColor}
              fill={profileColor}
              fillOpacity={0.15}
              strokeWidth={2}
              dot={{ r: 4, fill: profileColor, stroke: '#0a0e17', strokeWidth: 2 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Dimension Bars */}
      <div className="section-card">
        <div className="section-title">Dimension Breakdown</div>
        <div className="dimension-bars">
          {dimensionLabels.map((dim, i) => {
            const fillStyle = getDimensionFill(scores[i])
            return (
              <motion.div
                key={dim.key}
                className="dimension-row"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <div className="dimension-name">{dim.label}</div>
                <div className="dimension-labels">
                  <span className="dim-low">{dim.low}</span>
                  <span className="dim-high">{dim.high}</span>
                </div>
                <div className="dimension-track">
                  <div className="dimension-center" />
                  <div className="dimension-fill" style={fillStyle} />
                  <div style={{
                    position: 'absolute',
                    left: `${scores[i]}%`,
                    top: '-2px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: scores[i] >= 50 ? '#8b5cf6' : '#06b6d4',
                    border: '2px solid #0a0e17',
                    transform: 'translateX(-6px)',
                    transition: 'left 1s cubic-bezier(0.4, 0, 0.2, 1)',
                  }} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Narrative */}
      <div className="section-card">
        <div className="section-title">Your Strategic Narrative</div>
        <p className="section-text">{profile.narrative}</p>
      </div>

      {/* Blind Spot */}
      <div className="section-card">
        <div className="section-title blind-spot-title">Blind Spot</div>
        <p className="section-text">{profile.blindSpot}</p>
      </div>

      {/* Reflection Questions */}
      <div className="section-card">
        <div className="section-title">Reflection Questions</div>
        <ul className="questions-list">
          {profile.questions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ul>
      </div>

      {/* Choices Recap */}
      <div className="section-card">
        <div className="section-title">Your Choices</div>
        <div className="choices-recap">
          {choices.map((c, i) => {
            const scenario = scenarios.find(s => s.id === c.scenarioId)
            return (
              <div key={i} className="choice-recap-item">
                <span className="choice-recap-num">{String(i + 1).padStart(2, '0')}</span>
                <span style={{ color: 'var(--text-muted)', minWidth: 160 }}>{scenario?.title}</span>
                <span className="choice-recap-label">{c.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="results-actions">
        <button className="btn-primary" onClick={handleShare}>
          Copy Results to Clipboard
        </button>
        <button className="btn-secondary" onClick={onRestart}>
          Play Again
        </button>
      </div>

      {copied && (
        <motion.div
          className="copied-toast"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          Results copied to clipboard!
        </motion.div>
      )}
    </motion.div>
  )
}
