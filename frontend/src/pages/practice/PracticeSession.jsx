import { useState } from 'react'

export default function PracticeSession({
  questions,
  onFinish,
  onCancel,
  loading,
}) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})

  const question = questions[index]
  const isLast = index === questions.length - 1
  const answer = answers[question.id] || ''
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0

  const handleChange = (event) => {
    setAnswers((prev) => ({ ...prev, [question.id]: event.target.value }))
  }

  return (
    <section className="panel practice-session" aria-label="Interview question">
      <p className="practice-progress">
        Question {index + 1} of {questions.length}
      </p>
      <progress
        value={index + 1}
        max={questions.length}
        aria-label="Interview progress"
      />

      <h2 className="practice-question">{question.text}</h2>

      <div className="field">
        <label htmlFor="answer">Your answer</label>
        <textarea
          id="answer"
          rows={8}
          value={answer}
          onChange={handleChange}
          placeholder="Type your answer here…"
        />
        <p className="practice-hint">{wordCount} words</p>
      </div>

      <div className="practice-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
        <div className="practice-nav">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setIndex((i) => i - 1)}
            disabled={index === 0}
          >
            Back
          </button>
          {isLast ? (
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => onFinish(answers)}
              disabled={loading}
            >
              {loading ? 'Evaluating…' : 'Finish and see feedback'}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => setIndex((i) => i + 1)}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
