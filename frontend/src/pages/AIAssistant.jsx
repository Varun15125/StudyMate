import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import "./AIAssistant.css";
import { useState } from "react";
import {
    ArrowUp,
    Sparkles,
    BookOpen,
    Plus,
    MessageSquare,
    LoaderCircle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github.css";
import "katex/dist/katex.min.css";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AIAssistant() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAsk = async (e) => {
        e.preventDefault();

        const userQuestion = question.trim();

        if (!userQuestion || loading) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", content: userQuestion },
        ]);

        setQuestion("");
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/ai/ask`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    question: userQuestion,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to get an answer.");
            }

            setMessages((previous) => [
                ...previous,
                { role: "assistant", content: data.answer },
            ]);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const startNewChat = () => {
        if (loading) return;
        setMessages([]);
        setQuestion("");
        setError("");
    };

    const suggestions = [
        {
            icon: BookOpen,
            title: "Explain a concept",
            prompt: "Explain digital logic gates with examples.",
        },
        {
            icon: Sparkles,
            title: "Create a study quiz",
            prompt: "Create a short quiz about digital electronics.",
        },
        {
            icon: MessageSquare,
            title: "Help with a problem",
            prompt: "Explain Ohm's law with a numerical example.",
        },
    ];

    return (
        <main className="ai-page">
            <TopNavbar title="AI Assistant" />
            <button
                type="button"
                className="ai-new-chat"
                onClick={startNewChat}
                disabled={loading}
            >
                <Plus size={17} />
                New chat
            </button>
            {/* <header className="ai-page-header">
                <div className="ai-page-brand">
                    <span className="ai-page-icon">
                        <Sparkles size={21} />
                    </span>
                    <div>
                        <h1>AI Assistant</h1>
                        <p>Your personal AI study companion</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="ai-new-chat"
                    onClick={startNewChat}
                    disabled={loading}
                >
                    <Plus size={17} />
                    New chat
                </button>
            </header> */}

            <section className="ai-chat-area">
                {messages.length === 0 ? (
                    <div className="ai-welcome">
                        <span className="ai-welcome-icon">
                            <Sparkles size={30} />
                        </span>

                        <h2>What would you like to learn today?</h2>

                        <p>
                            Ask questions, understand difficult concepts,
                            and explore new topics with your AI tutor.
                        </p>

                        <div className="ai-suggestion-grid">
                            {suggestions.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <button
                                        type="button"
                                        className="ai-suggestion-card"
                                        key={item.title}
                                        onClick={() => setQuestion(item.prompt)}
                                    >
                                        <Icon size={19} />
                                        <span>{item.title}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="ai-messages">
                        {messages.map((message, index) => (
                            <article
                                className={`ai-message ai-${message.role}`}
                                key={index}
                            >
                                {message.role === "assistant" && (
                                    <span className="ai-message-icon">
                                        <Sparkles size={16} />
                                    </span>
                                )}

                                <div className="ai-message-content">
                                    {message.role === "assistant" ? (
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm, remarkMath]}
                                            rehypePlugins={[rehypeKatex, rehypeHighlight]}
                                        >
                                            {message.content}
                                        </ReactMarkdown>
                                    ) : (
                                        message.content
                                    )}
                                </div>
                            </article>
                        ))}

                        {loading && (
                            <div className="ai-loading">
                                <LoaderCircle size={18} className="animate-spin" />
                                Your AI tutor is thinking...
                            </div>
                        )}
                    </div>
                )}

                {error && (
                    <div className="ai-chat-error" role="alert">
                        {error}
                    </div>
                )}
            </section>

            <footer className="ai-chat-footer">
                <form className="ai-chat-input" onSubmit={handleAsk}>
                    <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask anything about your studies..."
                        rows={2}
                        maxLength={5000}
                        disabled={loading}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                e.currentTarget.form.requestSubmit();
                            }
                        }}
                    />

                    <button
                        type="submit"
                        aria-label="Send message"
                        disabled={loading || !question.trim()}
                    >
                        {loading ? (
                            <LoaderCircle size={19} className="animate-spin" />
                        ) : (
                            <ArrowUp size={19} />
                        )}
                    </button>
                </form>

                <p>StudyMate AI can make mistakes. Verify important information.</p>
            </footer>
        </main>
    );
}

export default AIAssistant;
