import { motion } from 'framer-motion'

export default function IntroScreen({ playerName, onStart }) {
  return (
    <motion.div
      className="screen intro-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="intro-role">Your New Role</div>

      <h2 className="intro-greeting">
        Welcome, <span>{playerName}</span>
      </h2>

      <p className="intro-text">
        You've just been appointed <strong>Chief Platform Officer</strong> at Craftly -- a new marketplace
        connecting independent artisan furniture makers with interior designers. You have funding,
        a small team, and 10 critical strategic decisions ahead of you. Every choice will shape
        Craftly's DNA: how it grows, who it serves, and whether it survives.
      </p>

      <p className="intro-note">
        There are no right or wrong answers. Every choice reflects a legitimate strategic instinct
        with real tradeoffs. Your decisions will reveal your strategist profile.
      </p>

      <button className="btn-primary" onClick={onStart}>
        Take the Helm
      </button>
    </motion.div>
  )
}
