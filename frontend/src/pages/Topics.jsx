
import { useEffect, useState } from "react";
import {
    Plus,
    BookOpen,
    CheckCircle2,
    Circle,
    Trash2,
} from "lucide-react";

import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import "./Topics.css";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Topics() {
    const [topics, setTopics] = useState([]);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTopics = async () => {
        try {
            const response = await fetch(`${API_URL}/topics`, {
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch topics");
            }

            setTopics(data.topics || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTopics();
    }, []);

    const handleAddTopic = async (e) => {
        e.preventDefault();

        if (!title.trim() || !subject.trim()) return;

        try {
            const response = await fetch(`${API_URL}/topics`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    title: title.trim(),
                    subject: subject.trim(),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add topic");
            }

            setTopics((prev) => [data.topic, ...prev]);
            setTitle("");
            setSubject("");
            setShowForm(false);
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleToggleComplete = async (topic) => {
        try {
            const response = await fetch(`${API_URL}/topics/${topic._id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    completed: !topic.completed,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update topic");
            }

            setTopics((prev) =>
                prev.map((item) =>
                    item._id === topic._id ? data.topic : item
                )
            );

            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteTopic = async (id) => {
        try {
            const response = await fetch(`${API_URL}/topics/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete topic");
            }

            setTopics((prev) => prev.filter((topic) => topic._id !== id));
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const completedCount = topics.filter(
        (topic) => topic.completed
    ).length;

    return (
        <div className="topics-page">
            <TopNavbar />

            <main className="topics-container">
                <div className="topics-header">
                    <div>
                        <p className="topics-eyebrow">YOUR LEARNING JOURNEY</p>
                        <h1>My Topics</h1>
                        <p className="topics-subtitle">
                            Organize your subjects and track your learning progress.
                        </p>
                    </div>

                    <button
                        className="add-topic-btn"
                        onClick={() => setShowForm(!showForm)}
                    >
                        <Plus size={18} />
                        Add Topic
                    </button>
                </div>

                <div className="topics-summary">
                    <div className="topics-summary-icon">
                        <BookOpen size={23} />
                    </div>
                    <div>
                        <h3>{completedCount} / {topics.length}</h3>
                        <p>Topics completed</p>
                    </div>
                </div>

                {showForm && (
                    <form className="topic-form" onSubmit={handleAddTopic}>
                        <h3>Add a New Topic</h3>

                        <input
                            type="text"
                            placeholder="Topic name"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            maxLength={150}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject name"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            maxLength={100}
                            required
                        />

                        <div className="topic-form-actions">
                            <button type="submit">Save Topic</button>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                {error && <p className="topics-error">{error}</p>}

                {loading ? (
                    <p className="topics-message">Loading topics...</p>
                ) : topics.length === 0 ? (
                    <div className="topics-empty">
                        <BookOpen size={38} />
                        <h3>No topics added yet</h3>
                        <p>Add your first topic to start tracking your progress.</p>
                    </div>
                ) : (
                    <div className="topics-list">
                        {topics.map((topic) => (
                            <div
                                className={`topic-card ${topic.completed ? "completed" : ""
                                    }`}
                                key={topic._id}
                            >
                                <button
                                    className="topic-complete-btn"
                                    onClick={() => handleToggleComplete(topic)}
                                    title="Toggle completion"
                                >
                                    {topic.completed ? (
                                        <CheckCircle2 size={23} />
                                    ) : (
                                        <Circle size={23} />
                                    )}
                                </button>

                                <div className="topic-card-content">
                                    <h3>{topic.title}</h3>
                                    <p>{topic.subject}</p>
                                </div>

                                <span
                                    className={`topic-status ${topic.completed ? "done" : ""
                                        }`}
                                >
                                    {topic.completed ? "Completed" : "In Progress"}
                                </span>

                                <button
                                    className="delete-topic-btn"
                                    onClick={() => handleDeleteTopic(topic._id)}
                                    title="Delete topic"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Topics;
