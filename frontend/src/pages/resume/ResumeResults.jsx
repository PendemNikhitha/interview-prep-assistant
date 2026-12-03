function scoreLabel(score) {
  if (score >= 80) return 'Strong'
  if (score >= 60) return 'Good, with room to improve'
  return 'Needs work'
}

export default function ResumeResults({ result }) {
  const { score, words, sections, matched, missing, tips } = result

  return (
    <section className="resume-results" aria-label="Resume results">
      <div className="panel resume-score">
        <span className="resume-score-value">{score}</span>
        <div>
          <h2>ATS score</h2>
          <p className="resume-hint">
            {scoreLabel(score)} · {words} words
          </p>
        </div>
      </div>

      <div className="panel">
        <h2>Sections</h2>
        <ul className="resume-sections">
          {sections.map((section) => (
            <li key={section.name} className={section.found ? 'is-found' : 'is-missing'}>
              <span aria-hidden="true">{section.found ? '✓' : '✗'}</span>{' '}
              {section.name}
              <span className="resume-hint">
                {' '}
                {section.found ? 'found' : 'not found'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {(matched.length > 0 || missing.length > 0) && (
        <div className="panel">
          <h2>Job keywords</h2>
          {matched.length > 0 && (
            <>
              <p className="resume-label">In your resume</p>
              <ul className="resume-chips">
                {matched.map((word) => (
                  <li key={word} className="chip chip-good">
                    {word}
                  </li>
                ))}
              </ul>
            </>
          )}
          {missing.length > 0 && (
            <>
              <p className="resume-label">Missing</p>
              <ul className="resume-chips">
                {missing.map((word) => (
                  <li key={word} className="chip chip-bad">
                    {word}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {tips.length > 0 && (
        <div className="panel">
          <h2>How to improve</h2>
          <ul className="resume-tips">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
