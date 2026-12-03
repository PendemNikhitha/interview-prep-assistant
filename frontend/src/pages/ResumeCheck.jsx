import { useState } from 'react'
import { analyzeResume } from '../services/resumeService'
import ResumeForm from './resume/ResumeForm'
import ResumeResults from './resume/ResumeResults'
import './resume/ResumeCheck.css'

export default function ResumeCheck() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async (input) => {
    setLoading(true)
    setError('')
    try {
      setResult(await analyzeResume(input))
    } catch {
      setError('Could not analyse your resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="resume">
      <h1>Resume check</h1>
      <p className="resume-intro">
        Paste your resume (and, optionally, a job description) to get an ATS-style
        score. The score is a rough sample for now; real analysis will come from
        the backend later.
      </p>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}

      <ResumeForm onAnalyze={handleAnalyze} loading={loading} />

      {result && <ResumeResults result={result} />}
    </div>
  )
}
