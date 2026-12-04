import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LANGUAGES } from '../data/mockProblems'
import { getProblem, markSolved, submitSolution } from '../services/codingService'
import './coding/Coding.css'

export default function CodingProblem() {
  const { problemId } = useParams()
  const [problem, setProblem] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | missing | error
  const [language, setLanguage] = useState('javascript')
  const [codeByLanguage, setCodeByLanguage] = useState({})
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let cancelled = false
    getProblem(problemId)
      .then((found) => {
        if (cancelled) return
        if (found) {
          setProblem(found)
          setStatus('ready')
        } else {
          setStatus('missing')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [problemId])

  if (status === 'loading') return <p>Loading problem…</p>
  if (status === 'error') {
    return (
      <p className="alert alert-error" role="alert">
        Could not load this problem. <Link to="/coding">Back to problems</Link>
      </p>
    )
  }
  if (status === 'missing') {
    return (
      <div>
        <h1>Problem not found</h1>
        <p>
          <Link to="/coding">Back to problems</Link>
        </p>
      </div>
    )
  }

  const code = codeByLanguage[language] ?? problem.starterCode[language]

  const handleCodeChange = (event) => {
    setCodeByLanguage((prev) => ({ ...prev, [language]: event.target.value }))
    setResult(null)
  }

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value)
    setResult(null)
  }

  const handleReset = () => {
    setCodeByLanguage((prev) => {
      const next = { ...prev }
      delete next[language]
      return next
    })
    setResult(null)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setSubmitError('')
    try {
      const outcome = await submitSolution({ problemId, language, code })
      setResult(outcome)
      if (outcome.passed) markSolved(problemId)
    } catch {
      setSubmitError('Could not submit your solution. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="coding-problem">
      <p>
        <Link to="/coding">← All problems</Link>
      </p>
      <h1>{problem.title}</h1>
      <p className="problem-meta">
        <span
          className={`chip ${problem.difficulty === 'Easy' ? 'chip-good' : 'chip-warn'}`}
        >
          {problem.difficulty}
        </span>
        <span className="problem-topics">{problem.topics.join(' · ')}</span>
      </p>

      <section className="panel">
        <p>{problem.description}</p>
        <h2>Examples</h2>
        {problem.examples.map((example, index) => (
          <pre key={index} className="code-block">
            {`Input:  ${example.input}\nOutput: ${example.output}`}
          </pre>
        ))}
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setShowHint((shown) => !shown)}
          aria-expanded={showHint}
        >
          {showHint ? 'Hide hint' : 'Show hint'}
        </button>
        {showHint && <p className="coding-hint">{problem.hint}</p>}
      </section>

      <section className="panel coding-editor">
        <div className="coding-toolbar">
          <label htmlFor="language">Language</label>
          <select id="language" value={language} onChange={handleLanguageChange}>
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Reset code
          </button>
        </div>

        <textarea
          aria-label="Code editor"
          className="code-area"
          value={code}
          onChange={handleCodeChange}
          spellCheck={false}
          rows={12}
        />

        {submitError && (
          <p className="alert alert-error" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="button"
          className="btn btn-solid"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? 'Running…' : 'Submit solution'}
        </button>
      </section>

      {result && (
        <section className="panel" aria-label="Result">
          <p className={`alert ${result.passed ? 'alert-success' : 'alert-error'}`} role="status">
            {result.message}
          </p>
          <ul className="case-list">
            {result.cases.map((testCase) => (
              <li key={testCase.name}>
                <span className={testCase.passed ? 'case-pass' : 'case-fail'}>
                  {testCase.passed ? '✓' : '✗'} {testCase.name}
                </span>
                <code>{testCase.input}</code>
              </li>
            ))}
          </ul>
          <p className="coding-hint">
            Sample result only. Real code execution will come from the backend.
          </p>
        </section>
      )}
    </div>
  )
}
