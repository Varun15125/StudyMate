
import { ArrowRight, Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function WelcomeSection() {
  const { user } = useAuth();

  const [currentHour] = useState(new Date().getHours());

  const userName = user?.name?.split(" ")[0] || "Student";

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
        ? "Good afternoon"
        : "Good evening";

  return (
    <section className="welcome-section">
      <div>
        <div className="eyebrow">
          <span className="status-dot" /> YOUR LEARNING SPACE
        </div>

        <h1>
          {greeting}, {userName} <span aria-hidden="true"></span>
        </h1>

        <p>
          Small steps every day lead to big results. Ready to keep your momentum?
        </p>

        <div className="welcome-actions">
          <a className="button button-primary" href="/ai-assistant">
            <Plus size={17} /> Start studying
          </a>

          <a className="button button-quiet" href="/study-plans">
            View study plan <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;
