import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './screens/WelcomeScreen'
import IntroScreen from './screens/IntroScreen'
import ScenarioScreen from './screens/ScenarioScreen'
import ConsequenceScreen from './screens/ConsequenceScreen'
import ResultsScreen from './screens/ResultsScreen'
import scenarios from './scenarios'
import './App.css'

const STORAGE_KEY = 'platform-strategist-state'

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function App() {
  const [state, setState] = useState(() => {
    const saved = loadState()
    return saved || {
      screen: 'welcome',
      playerName: '',
      currentScenario: 0,
      scores: [50, 50, 50, 50, 50, 50],
      choices: [],
      lastConsequence: '',
      lastChoiceLabel: '',
    }
  })

  useEffect(() => {
    saveState(state)
  }, [state])

  const setScreen = useCallback((screen) => {
    setState(s => ({ ...s, screen }))
  }, [])

  const handleNameSubmit = useCallback((name) => {
    setState(s => ({ ...s, playerName: name, screen: 'intro' }))
  }, [])

  const handleStartGame = useCallback(() => {
    setState(s => ({ ...s, screen: 'scenario' }))
  }, [])

  const handleChoice = useCallback((choiceIndex) => {
    const scenario = scenarios[state.currentScenario]
    const choice = scenario.choices[choiceIndex]
    const newScores = [...state.scores]
    for (const [dimIndex, delta] of Object.entries(choice.scores)) {
      newScores[parseInt(dimIndex)] = Math.max(0, Math.min(100, newScores[parseInt(dimIndex)] + delta))
    }
    setState(s => ({
      ...s,
      scores: newScores,
      choices: [...s.choices, { scenarioId: scenario.id, choiceIndex, label: choice.label }],
      lastConsequence: choice.consequence,
      lastChoiceLabel: choice.label,
      screen: 'consequence',
    }))
  }, [state.currentScenario, state.scores, state.choices])

  const handleContinue = useCallback(() => {
    const next = state.currentScenario + 1
    if (next >= scenarios.length) {
      setState(s => ({ ...s, screen: 'results' }))
    } else {
      setState(s => ({ ...s, currentScenario: next, screen: 'scenario' }))
    }
  }, [state.currentScenario])

  const handleRestart = useCallback(() => {
    const fresh = {
      screen: 'welcome',
      playerName: '',
      currentScenario: 0,
      scores: [50, 50, 50, 50, 50, 50],
      choices: [],
      lastConsequence: '',
      lastChoiceLabel: '',
    }
    setState(fresh)
    saveState(fresh)
  }, [])

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {state.screen === 'welcome' && (
          <WelcomeScreen key="welcome" onSubmit={handleNameSubmit} initialName={state.playerName} />
        )}
        {state.screen === 'intro' && (
          <IntroScreen key="intro" playerName={state.playerName} onStart={handleStartGame} />
        )}
        {state.screen === 'scenario' && (
          <ScenarioScreen
            key={`scenario-${state.currentScenario}`}
            scenario={scenarios[state.currentScenario]}
            scenarioIndex={state.currentScenario}
            totalScenarios={scenarios.length}
            onChoice={handleChoice}
          />
        )}
        {state.screen === 'consequence' && (
          <ConsequenceScreen
            key={`consequence-${state.currentScenario}`}
            consequence={state.lastConsequence}
            choiceLabel={state.lastChoiceLabel}
            scenarioIndex={state.currentScenario}
            totalScenarios={scenarios.length}
            onContinue={handleContinue}
          />
        )}
        {state.screen === 'results' && (
          <ResultsScreen
            key="results"
            playerName={state.playerName}
            scores={state.scores}
            choices={state.choices}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
