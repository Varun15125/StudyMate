import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import { useState } from "react";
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

function StudyPlans() {
    const [plans, setPlans] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("60");

    const handleCreatePlan = (event) => {
        event.preventDefault();

        if (!title.trim() || !subject.trim() || !date) return;

        const newPlan = {
            id: Date.now(),
            title: title.trim(),
            subject: subject.trim(),
            date,
            duration,
            completed: false,
        };

        setPlans((previous) => [...previous, newPlan]);
        setTitle("");
        setSubject("");
        setDate("");
        setDuration("60");
        setShowForm(false);
    };

    const toggleComplete = (id) => {
        setPlans((previous) =>
            previous.map((plan) =>
                plan.id === id
                    ? { ...plan, completed: !plan.completed }
                    : plan
            )
        );
    };

    const deletePlan = (id) => {
        setPlans((previous) =>
            previous.filter((plan) => plan.id !== id)
        );
    };

    const completedCount = plans.filter(
        (plan) => plan.completed
    ).length;

    return (
        <main className="study-plans-page">
            <TopNavbar title="Study Plans" />
            {/* <header className="study-plans-header">
                <div>
                    <span className="study-plans-eyebrow">
                        PLAN YOUR PROGRESS
                    </span>
                    <h1>Study Plans</h1>
                    <p>Build consistent habits and stay on track with your goals.</p>
                </div>

                <button
                    className="create-plan-button"
                    onClick={() => setShowForm((previous) => !previous)}
                >
                    <Plus size={18} />
                    Create study plan
                </button>
            </header> */}

            <section className="study-plan-stats">
                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon"><BookOpen /></span>
                    <div>
                        <h3>{plans.length}</h3>
                        <p>Total tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon"><CheckCircle2 /></span>
                    <div>
                        <h3>{completedCount}</h3>
                        <p>Completed tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon"><Clock /></span>
                    <div>
                        <h3>{plans.filter((plan) => !plan.completed).length}</h3>
                        <p>Remaining tasks</p>
                    </div>
                </div>
            </section>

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
                            >
                                Cancel
                            </button>

                            <button type="submit" className="save-plan-button">
                                Save study plan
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

                {plans.length === 0 ? (
                    <div className="study-plans-empty">
                        <span><CalendarDays size={32} /></span>
                        <h3>No study plans yet</h3>
                        <p>Create your first study task and start organizing your learning.</p>
                        <button onClick={() => setShowForm(true)}>
                            <Plus size={17} />
                            Create your first plan
                        </button>
                    </div>
                ) : (
                    <div className="study-plans-list">
                        {plans.map((plan) => (
                            <article
                                className={`study-plan-item ${plan.completed ? "completed" : ""}`}
                                key={plan.id}
                            >
                                <button
                                    className="plan-complete-button"
                                    onClick={() => toggleComplete(plan.id)}
                                    aria-label={
                                        plan.completed ? "Mark as incomplete" : "Mark as completed"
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
                                        <span><CalendarDays size={14} /> {plan.date}</span>
                                        <span><Clock size={14} /> {plan.duration} min</span>
                                    </div>
                                </div>

                                <button
                                    className="delete-plan-button"
                                    onClick={() => deletePlan(plan.id)}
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
