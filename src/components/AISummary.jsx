function AISummary({ summary, issues }) {
  return (
    <div className="ai-summary">
      <div className="ai-summary-header">
        <span className="ai-badge">✦ AI-GENERATED SUMMARY</span>
      </div>
      <p className="ai-summary-text">{summary}</p>
      {issues && issues.length > 0 && (
        <div className="ai-issues">
          <p className="ai-issues-label">Key Issues</p>
          <div className="ai-issues-tags">
            {issues.map(issue => (
              <span key={issue} className="ai-issue-tag">{issue}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AISummary
