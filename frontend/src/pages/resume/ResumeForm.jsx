import { useState } from 'react'

const MAX_FILE_BYTES = 200 * 1024

export default function ResumeForm({ onAnalyze, loading }) {
  const [resumeText, setResumeText] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [error, setError] = useState('')

  // Reads a plain .txt file in the browser. PDF/Word files need the backend.
  const handleFile = (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.txt')) {
      setError('Only .txt files can be read for now. Paste PDF or Word text instead.')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('That file is too large (200 KB maximum).')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setResumeText(String(reader.result))
      setError('')
    }
    reader.onerror = () => setError('Could not read that file.')
    reader.readAsText(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (resumeText.trim().length < 30) {
      setError('Paste your resume text first (at least a few lines).')
      return
    }
    setError('')
    onAnalyze({ resumeText, jobDescription })
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="resume">Resume text</label>
        <textarea
          id="resume"
          rows={10}
          value={resumeText}
          onChange={(e) => {
            setResumeText(e.target.value)
            setError('')
          }}
          placeholder="Paste your resume here…"
          aria-invalid={error ? 'true' : 'false'}
        />
        <div className="resume-file">
          <label htmlFor="resume-file" className="btn btn-outline">
            Upload .txt file
          </label>
          <input
            id="resume-file"
            type="file"
            accept=".txt,text/plain"
            onChange={handleFile}
          />
        </div>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="jd">Job description (optional)</label>
        <textarea
          id="jd"
          rows={6}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description to check keyword match…"
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Analysing…' : 'Check my resume'}
      </button>
    </form>
  )
}
