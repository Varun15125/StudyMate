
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
    X,
} from "lucide-react";

import "./StudyPlans.css";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function StudyPlans() {
    const [plans, setPlans] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([
        { subject: "", title: "" },
    ]);
    const [date, setDate] = useState("");
    const [duration, setDuration] = useState("60");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch study plans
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

    // Add another task row
    const addTask = () => {
        setTasks((previous) => [
            ...previous,
            { subject: "", title: "" },
        ]);
    };

    // Update task input
    const handleTaskChange = (index, field, value) => {
        setTasks((previous) =>
            previous.map((task, i) =>
                i === index
                    ? { ...task, [field]: value }
                    : task
            )
        );
    };

    // Remove a task row
    const removeTask = (index) => {
        setTasks((previous) =>
            previous.filter((_, i) => i !== index)
        );
    };

    // Reset form
    const resetForm = () => {
        setTitle("");
        setTasks([{ subject: "", title: "" }]);
        setDate("");
        setDuration("60");
        setShowForm(false);
    };

    // Create study plan
    const handleCreatePlan = async (event) => {
        event.preventDefault();

        const validTasks = tasks.filter(
            (task) =>
                task.subject.trim() && task.title.trim()
        );

        if (!title.trim() || !date || validTasks.length === 0) {
            setError("Please provide a plan title, date and at least one complete task.");
            return;
        }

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
                    tasks: validTasks.map((task) => ({
                        subject: task.subject.trim(),
                        title: task.title.trim(),
                    })),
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

            resetForm();
            setSuccess("Study plan created successfully.");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setSubmitting(false);
        }
    };

    // Update individual task completion
    const toggleTaskComplete = async (
        planId,
        taskId,
        completed
    ) => {
        try {
            setError("");
            setSuccess("");

            const response = await fetch(
                `${API_URL}/study-plans/${planId}/tasks/${taskId}`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        completed: !completed,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to update study task."
                );
            }

            setPlans((previous) =>
                previous.map((plan) =>
                    plan._id === planId ? data.studyPlan : plan
                )
            );

            setSuccess("Study task updated successfully.");
        } catch (err) {
            setError(err.message || "Something went wrong.");
        }
    };

    // Delete study plan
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

    const totalTasks = plans.reduce(
        (total, plan) =>
            total + (plan.tasks?.length || 0),
        0
    );

    const completedTasks = plans.reduce(
        (total, plan) =>
            total +
            (plan.tasks?.filter((task) => task.completed).length || 0),
        0
    );

    const remainingTasks = totalTasks - completedTasks;

    return (
        <main className="study-plans-page">
            <TopNavbar title="Study Plans" />

            <section className="study-plan-stats">
                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <BookOpen />
                    </span>
                    <div>
                        <h3>{totalTasks}</h3>
                        <p>Total tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <CheckCircle2 />
                    </span>
                    <div>
                        <h3>{completedTasks}</h3>
                        <p>Completed tasks</p>
                    </div>
                </div>

                <div className="study-plan-stat">
                    <span className="study-plan-stat-icon">
                        <Clock />
                    </span>
                    <div>
                        <h3>{remainingTasks}</h3>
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
                    <h2>Create a new study plan</h2>

                    <form onSubmit={handleCreatePlan}>
                        <label>
                            Study plan title
                            <input
                                type="text"
                                placeholder="e.g. GATE ECE Preparation"
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                required
                            />
                        </label>

                        <div className="study-plan-task-heading">
                            <h3>Subjects and tasks</h3>
                            <p>Add multiple subjects to this study plan.</p>
                        </div>

                        {tasks.map((task, index) => (
                            <div
                                className="study-plan-task-form-row"
                                key={index}
                            >
                                <label>
                                    Subject
                                    <input
                                        type="text"
                                        placeholder="e.g. Digital Electronics"
                                        value={task.subject}
                                        onChange={(event) =>
                                            handleTaskChange(
                                                index,
                                                "subject",
                                                event.target.value
                                            )
                                        }
                                        required
                                    />
                                </label>

                                <label>
                                    Task / Topic
                                    <input
                                        type="text"
                                        placeholder="e.g. Boolean Algebra"
                                        value={task.title}
                                        onChange={(event) =>
                                            handleTaskChange(
                                                index,
                                                "title",
                                                event.target.value
                                            )
                                        }
                                        required
                                    />
                                </label>

                                {tasks.length > 1 && (
                                    <button
                                        type="button"
                                        className="remove-study-task-button"
                                        onClick={() => removeTask(index)}
                                        aria-label="Remove task"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                            </div>
                        ))}

                        <button
                            type="button"
                            className="add-study-task-button"
                            onClick={addTask}
                        >
                            <Plus size={17} />
                            Add another subject/task
                        </button>

                        <div className="study-plan-form-row">
                            <label>
                                Study date
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(event) =>
                                        setDate(event.target.value)
                                    }
                                    required
                                />
                            </label>

                            <label>
                                Duration
                                <select
                                    value={duration}
                                    onChange={(event) =>
                                        setDuration(event.target.value)
                                    }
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
                                onClick={resetForm}
                                disabled={submitting}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-plan-button"
                                disabled={submitting}
                            >
                                {submitting
                                    ? "Saving..."
                                    : "Save study plan"}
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

                    {!showForm && (
                        <button
                            className="save-plan-button"
                            onClick={() => setShowForm(true)}
                        >
                            <Plus size={17} />
                            Create study plan
                        </button>
                    )}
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
                            Create your first study plan and organize
                            multiple subjects in one place.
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
                                <div className="study-plan-details">
                                    <h3>{plan.title}</h3>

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

                                    <div className="study-plan-task-list">
                                        {(plan.tasks || []).map((task) => (
                                            <div
                                                className={`study-plan-task-item ${task.completed
                                                    ? "completed"
                                                    : ""
                                                    }`}
                                                key={task._id}
                                            >
                                                <button
                                                    className="plan-complete-button"
                                                    onClick={() =>
                                                        toggleTaskComplete(
                                                            plan._id,
                                                            task._id,
                                                            task.completed
                                                        )
                                                    }
                                                    aria-label={
                                                        task.completed
                                                            ? "Mark task incomplete"
                                                            : "Mark task completed"
                                                    }
                                                >
                                                    {task.completed ? (
                                                        <CheckCircle2 size={21} />
                                                    ) : (
                                                        <Circle size={21} />
                                                    )}
                                                </button>

                                                <div>
                                                    <strong>
                                                        {task.subject}
                                                    </strong>
                                                    <p>{task.title}</p>
                                                </div>
                                            </div>
                                        ))}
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
