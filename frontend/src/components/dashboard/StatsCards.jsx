
import { useEffect, useState } from "react";
import {
  BookOpenCheck,
  Clock3,
  FileText,
  Flame,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function StatsCards() {
  const [documentCount, setDocumentCount] = useState(0);
  const [studyHours, setStudyHours] = useState("0");
  const [completedTopics, setCompletedTopics] = useState(0);

  const [documentsLoading, setDocumentsLoading] = useState(true);
  const [studyHoursLoading, setStudyHoursLoading] = useState(true);
  const [topicsLoading, setTopicsLoading] = useState(true);

  // Fetch total uploaded documents
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await fetch(`${API_URL}/documents`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load documents.");
        }

        setDocumentCount(data.count ?? data.documents?.length ?? 0);
      } catch (error) {
        console.error("Document statistics error:", error);
      } finally {
        setDocumentsLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  // Calculate study hours from completed study plans
  useEffect(() => {
    const fetchStudyHours = async () => {
      try {
        const response = await fetch(`${API_URL}/study-plans`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load study plans.");
        }

        const completedPlans = (data.studyPlans || []).filter(
          (plan) => plan.completed
        );

        const totalMinutes = completedPlans.reduce(
          (total, plan) => total + Number(plan.duration || 0),
          0
        );

        setStudyHours((totalMinutes / 60).toFixed(1));
      } catch (error) {
        console.error("Study hours statistics error:", error);
      } finally {
        setStudyHoursLoading(false);
      }
    };

    fetchStudyHours();
  }, []);

  // Fetch completed topics
  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const response = await fetch(`${API_URL}/topics`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load topics.");
        }

        const completed = (data.topics || []).filter(
          (topic) => topic.completed
        );

        setCompletedTopics(completed.length);
      } catch (error) {
        console.error("Topics statistics error:", error);
      } finally {
        setTopicsLoading(false);
      }
    };

    fetchTopics();
  }, []);

  const stats = [
    {
      label: "Study time",
      value: studyHoursLoading ? "..." : studyHours,
      unit: "hrs",
      note: "From completed study plans",
      icon: Clock3,
      tone: "purple",
    },
    {
      label: "Documents",
      value: documentsLoading ? "..." : String(documentCount),
      unit: "",
      note: "Total uploaded documents",
      icon: FileText,
      tone: "blue",
    },
    {
      label: "Topics mastered",
      value: topicsLoading ? "..." : String(completedTopics),
      unit: "",
      note: "Completed study topics",
      icon: BookOpenCheck,
      tone: "green",
    },
    {
      label: "Study streak",
      value: "7",
      unit: "days",
      note: "Personal best: 12 days",
      icon: Flame,
      tone: "orange",
    },
  ];

  return (
    <section
      className="stats-grid"
      aria-label="Your learning statistics"
    >
      {stats.map(
        ({ label, value, unit, note, icon: Icon, tone }) => (
          <article className="stat-card" key={label}>
            <div className="stat-card-heading">
              <span>{label}</span>

              <span className={`stat-icon ${tone}`}>
                <Icon size={18} />
              </span>
            </div>

            <div className="stat-value">
              {value}
              <small>{unit}</small>
            </div>

            <p>{note}</p>
          </article>
        )
      )}
    </section>
  );
}

export default StatsCards;
