import { motion } from 'framer-motion'

export default function ConsequenceScreen({ consequence, choiceLabel, scenarioIndex, totalScenarios, onContinue }) {
  const isLast = scenarioIndex >= totalScenarios - 1

  return (
    <motion.div
      className="screen consequence-container"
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
            style={{ width: `${((scenarioIndex + 1) / totalScenarios) * 100}%` }}
          />
        </div>
      </div>

      <div className="consequence-badge">Consequence</div>

      <div className="consequence-choice">
        &ldquo;{choiceLabel}&rdquo;
      </div>

      <div className="consequence-text">
        {consequence}
      </div>

      <button className="btn-primary" onClick={onContinue}>
        {isLast ? 'View Your Profile' : 'Next Scenario'}
      </button>
    </motion.div>
  )
}
