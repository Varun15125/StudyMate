
import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import { useEffect, useState } from "react";
import {
    Plus,
    CalendarDays,
    Clock,
    BookOpen,
    Trash2,
    CheckCircle2,
    Circle,
} from "lucide-react";

import "./StudyPlans.css";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function StudyPlans() {
    const [plans, setPlans] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("60");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch study plans from backend
    useEffect(() => {
        const fetchPlans = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(`${API_URL}/study-plans`, {
                    method: "GET",
                    credentials: "include",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to load study plans."
                    );
                }

                setPlans(data.studyPlans || []);
            } catch (err) {
                setError(err.message || "Something went wrong.");
            } finally {
                setLoading(false);
            }
        };

        fetchPlans();
    }, []);

    // Create a new study plan
    const handleCreatePlan = async (event) => {
        event.preventDefault();

        if (!title.trim() || !subject.trim() || !date) return;

        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            const response = await fetch(`${API_URL}/study-plans`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: title.trim(),
                    subject: subject.trim(),
                    date,
                    duration: Number(duration),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to create study plan."
                );
            }

            setPlans((previous) => [...previous, data.studyPlan]);

            setTitle("");
            setSubject("");
            setDate("");
            setDuration("60");
            setShowForm(false);

            setSuccess("Study plan created successfully.");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setSubmitting(false);
        }
    };

    // Update study plan completion status
    const toggleComplete = async (id, completed) => {
        try {
            setError("");
            setSuccess("");

            const response = await fetch(`${API_URL}/study-plans/${id}`, {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    completed: !completed,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to update study plan."
                );
            }

            setPlans((previous) =>
                previous.map((plan) =>
                    plan._id === id ? data.studyPlan : plan
                )
            );

            setSuccess("Study plan updated successfully.");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        }
    };

    // Delete a study plan
    const deletePlan = async (id) => {
        try {
            setError("");
            setSuccess("");

            const response = await fetch(`${API_URL}/study-plans/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to delete study plan."
                );
            }

            setPlans((previous) =>
                previous.filter((plan) => plan._id !== id)
            );

            setSuccess("Study plan deleted successfully.");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        }
    };

    const completedCount = plans.filter(
        (plan) => plan.completed
    ).length;

    const remainingCount = plans.length - completedCount;

    return (
        <main className="study-plans-page">
            <TopNavbar title="Study Plans" />

            <section className="study-plan-stats">
                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <BookOpen />
                    </span>
                    <div>
                        <h3>{plans.length}</h3>
                        <p>Total tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <CheckCircle2 />
                    </span>
                    <div>
                        <h3>{completedCount}</h3>
                        <p>Completed tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <Clock />
                    </span>
                    <div>
                        <h3>{remainingCount}</h3>
                        <p>Remaining tasks</p>
                    </div>
                </div>
            </section>

            {error && (
                <p className="study-plan-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="study-plan-success" role="status">
                    {success}
                </p>
            )}

            {showForm && (
                <section className="study-plan-form-card">
                    <h2>Create a new study task</h2>

                    <form onSubmit={handleCreatePlan}>
                        <label>
                            Task title
                            <input
                                type="text"
                                placeholder="e.g. Revise digital electronics"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                required
                            />
                        </label>

                        <label>
                            Subject
                            <input
                                type="text"
                                placeholder="e.g. Digital Electronics"
                                value={subject}
                                onChange={(event) => setSubject(event.target.value)}
                                required
                            />
                        </label>

                        <div className="study-plan-form-row">
                            <label>
                                Study date
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(event) => setDate(event.target.value)}
                                    required
                                />
                            </label>

                            <label>
                                Duration
                                <select
                                    value={duration}
                                    onChange={(event) => setDuration(event.target.value)}
                                >
                                    <option value="30">30 minutes</option>
                                    <option value="60">1 hour</option>
                                    <option value="90">1.5 hours</option>
                                    <option value="120">2 hours</option>
                                    <option value="180">3 hours</option>
                                </select>
                            </label>
                        </div>

                        <div className="study-plan-form-actions">
                            <button
                                type="button"
                                className="cancel-plan-button"
                                onClick={() => setShowForm(false)}
                                disabled={submitting}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-plan-button"
                                disabled={submitting}
                            >
                                {submitting ? "Saving..." : "Save study plan"}
                            </button>
                        </div>
                    </form>
                </section>
            )}

            <section className="study-plans-content">
                <div className="study-plans-section-heading">
                    <div>
                        <h2>Your study schedule</h2>
                        <p>Track your learning activities.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="study-plans-empty">
                        <p>Loading your study plans...</p>
                    </div>
                ) : plans.length === 0 ? (
                    <div className="study-plans-empty">
                        <span>
                            <CalendarDays size={32} />
                        </span>
                        <h3>No study plans yet</h3>
                        <p>
                            Create your first study task and start organizing your learning.
                        </p>
                        <button onClick={() => setShowForm(true)}>
                            <Plus size={17} />
                            Create your first plan
                        </button>
                    </div>
                ) : (
                    <div className="study-plans-list">
                        {plans.map((plan) => (
                            <article
                                className={`study-plan-item ${plan.completed ? "completed" : ""
                                    }`}
                                key={plan._id}
                            >
                                <button
                                    className="plan-complete-button"
                                    onClick={() =>
                                        toggleComplete(plan._id, plan.completed)
                                    }
                                    aria-label={
                                        plan.completed
                                            ? "Mark as incomplete"
                                            : "Mark as completed"
                                    }
                                >
                                    {plan.completed ? (
                                        <CheckCircle2 size={23} />
                                    ) : (
                                        <Circle size={23} />
                                    )}
                                </button>

                                <div className="study-plan-details">
                                    <h3>{plan.title}</h3>
                                    <p>{plan.subject}</p>

                                    <div className="study-plan-meta">
                                        <span>
                                            <CalendarDays size={14} />
                                            {plan.date}
                                        </span>
                                        <span>
                                            <Clock size={14} />
                                            {plan.duration} min
                                        </span>
                                    </div>
                                </div>

                                <button
                                    className="delete-plan-button"
                                    onClick={() => deletePlan(plan._id)}
                                    aria-label="Delete study plan"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default StudyPlans;
