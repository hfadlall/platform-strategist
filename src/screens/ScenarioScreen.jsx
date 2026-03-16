import { motion } from 'framer-motion'

const letters = ['A', 'B', 'C', 'D']

export default function ScenarioScreen({ scenario, scenarioIndex, totalScenarios, onChoice }) {
  return (
    <motion.div
      className="screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="progress-bar-container">
        <div className="progress-header">
          <span className="progress-label">Scenario</span>
          <span className="progress-count">{scenarioIndex + 1} / {totalScenarios}</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${((scenarioIndex) / totalScenarios) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="scenario-title">
        {scenario.title}
      </h2>

      <p className="scenario-context">{scenario.context}</p>

      <div className="choices-grid">
        {scenario.choices.map((choice, i) => (
          <motion.button
            key={i}
            className="choice-card"
            onClick={() => onChoice(i)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.98 }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span className="choice-letter">{letters[i]}</span>
              <div>
                <div className="choice-label">{choice.label}</div>
                <div className="choice-description">{choice.description}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
