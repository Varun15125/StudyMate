import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";
import { ArrowUp, BookOpen, Sparkles, LoaderCircle } from "lucide-react";
import rehypeHighlight from "rehype-highlight";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

import "highlight.js/styles/github.css";
import "katex/dist/katex.min.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();

    if (!question.trim() || loading) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch(`${API_URL}/ai/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          question: question.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to get an answer.");
      }

      setAnswer(data.answer);
      setQuestion("");
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (text) => {
    setQuestion(text);
    setError("");
  };

  return (
    <section className="panel assistant-panel" id="ai-tutor">
      <div className="assistant-heading">
        <span className="assistant-mark">
          <Sparkles size={18} />
        </span>

        <div>
          <h2>Ask your AI tutor</h2>
          <p>Get unstuck, understand more.</p>
        </div>
      </div>

      <form className="assistant-prompt" onSubmit={handleAsk}>
        <input
          type="text"
          placeholder="What are you working on today?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={loading}
          maxLength={5000}
          aria-label="Ask your AI tutor a question"
        />

        <button
          type="submit"
          aria-label="Send question"
          disabled={loading || !question.trim()}
        >
          {loading ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <ArrowUp size={17} />
          )}
        </button>
      </form>

      {loading && (
        <div className="assistant-loading">
          <LoaderCircle size={17} className="animate-spin" />
          <span>Your AI tutor is thinking...</span>
        </div>
      )}

      {error && (
        <div className="assistant-error" role="alert">
          {error}
        </div>
      )}

      {answer && (
        <div className="assistant-answer">
          <div className="assistant-answer-heading">
            <Sparkles size={16} />
            <h3>AI Tutor Response</h3>
          </div>

          <div className="assistant-answer-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[rehypeKatex, rehypeHighlight]}
            >
              {answer}
            </ReactMarkdown>
          </div>
        </div>
      )}

      <div className="suggestion-label">TRY ASKING</div>

      <div className="suggestions">
        <button
          type="button"
          onClick={() =>
            handleSuggestion("Explain a difficult concept with an example.")
          }
        >
          <BookOpen size={14} />
          Explain a concept
        </button>

        <button
          type="button"
          onClick={() =>
            handleSuggestion("Create a short study quiz with answers.")
          }
        >
          <Sparkles size={14} />
          Make a study quiz
        </button>
      </div>

      <p className="assistant-footnote">
        Your AI tutor is powered by Groq.
      </p>
    </section>
  );
}

export default AIAssistant;
