import { INTERVIEW_TYPES, ROLES } from '../../data/mockQuestions'

function labelFor(list, value) {
  return list.find((item) => item.value === value)?.label || value
}

export default function PracticeResults({ config, questions, result, onRestart }) {
  const summary =
    config.type === 'technical'
      ? `${labelFor(INTERVIEW_TYPES, config.type)} · ${labelFor(ROLES, config.role)}`
      : labelFor(INTERVIEW_TYPES, config.type)

  return (
    <div className="practice-results">
      <section className="panel practice-score" aria-label="Overall score">
        <span className="practice-score-value">{result.overall}%</span>
        <div>
          <h2>Overall score</h2>
          <p className="practice-hint">{summary}</p>
        </div>
      </section>

      {questions.map((question, i) => {
        const item = result.items.find((entry) => entry.id === question.id)
        const answer = result.answers[question.id]
        return (
          <article className="panel practice-feedback" key={question.id}>
            <header>
              <h3>
                {i + 1}. {question.text}
              </h3>
              <span className="practice-chip">{item.score}%</span>
            </header>

            <p className="practice-label">Your answer</p>
            <p className="practice-answer">{answer?.trim() || 'No answer given.'}</p>

            {item.strengths.length > 0 && (
              <>
                <p className="practice-label">What went well</p>
                <ul>
                  {item.strengths.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </>
            )}
            {item.improvements.length > 0 && (
              <>
                <p className="practice-label">How to improve</p>
                <ul>
                  {item.improvements.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        )
      })}

      <button type="button" className="btn btn-solid" onClick={onRestart}>
        Practise again
      </button>
    </div>
  )
}
