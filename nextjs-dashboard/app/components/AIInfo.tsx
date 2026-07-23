export default function AIAssitant() {
    return (
      <div className="ai-card">
      <h2>🤖 AI Assistant</h2>

      <textarea
        placeholder="Ask anything..."
      />
      <button>Ask AI </button>
        <div className="response">
          <h3>Answer</h3>
          <p></p>
        </div>
    </div>
    )
}