import { useState } from 'react'
import {
  evaluateAnswers,
  getQuestions,
  saveAttempt,
} from '../services/interviewService'
import PracticeResults from './practice/PracticeResults'
import PracticeSession from './practice/PracticeSession'
import PracticeSetup from './practice/PracticeSetup'
import './practice/Practice.css'

// Three steps: "setup" -> "session" -> "results".
export default function Practice() {
  const [step, setStep] = useState('setup')
  const [config, setConfig] = useState(null)
  const [questions, setQuestions] = useState([])
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleStart = async (settings) => {
    setLoading(true)
    setError('')
    try {
      const list = await getQuestions(settings)
      setConfig(settings)
      setQuestions(list)
      setStep('session')
    } catch {
      setError('Could not load questions. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleFinish = async (answers) => {
    setLoading(true)
    setError('')
    try {
      const evaluation = await evaluateAnswers(questions, answers)
      saveAttempt({
        role: config.role,
        type: config.type,
        overall: evaluation.overall,
      })
      setResult({ ...evaluation, answers })
      setStep('results')
    } catch {
      setError('Could not evaluate your answers. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRestart = () => {
    setStep('setup')
    setQuestions([])
    setResult(null)
    setError('')
  }

  return (
    <div className="practice">
      <h1>Practice interview</h1>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}

      {step === 'setup' && (
        <PracticeSetup onStart={handleStart} loading={loading} />
      )}
      {step === 'session' && (
        <PracticeSession
          questions={questions}
          onFinish={handleFinish}
          onCancel={handleRestart}
          loading={loading}
        />
      )}
      {step === 'results' && (
        <PracticeResults
          config={config}
          questions={questions}
          result={result}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}
