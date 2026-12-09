import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../utils/api";
import { Loader2, Calendar, FileText } from "lucide-react";

const statusStyles = {
  completed: "bg-[#E8F5E9] text-[#2E7D32]",
  "in-progress": "bg-amber-50 text-amber-700",
};

const InterviewHistory = () => {
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/api/interview/history");
        setInterviews(data.interviews || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load interview history."
        );
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Interview History
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Revisit your past sessions and download their reports.
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20 text-gray-500">
            <Loader2 size={20} className="animate-spin mr-2" />
            Loading your interviews...
          </div>
        )}

        {!loading && error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {!loading && !error && interviews.length === 0 && (
          <div className="text-center py-16 bg-white border border-[#E8F5E9] rounded-2xl">
            <FileText size={32} className="text-[#2E7D32] mx-auto mb-3" />
            <p className="text-sm text-gray-700 font-semibold">
              No interviews yet.
            </p>
            <p className="text-xs text-gray-500 mt-1 mb-5">
              Run your first AI interview to see it here.
            </p>
            <button
              onClick={() => navigate("/interview")}
              className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition cursor-pointer"
            >
              Start Interview
            </button>
          </div>
        )}

        {!loading && !error && interviews.length > 0 && (
          <div className="space-y-3">
            {interviews.map((interview) => (
              <button
                key={interview._id}
                onClick={() => navigate(`/interview/${interview._id}`)}
                className="w-full text-left bg-white border border-[#E8F5E9] rounded-2xl p-5 hover:shadow-md transition flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <h3 className="font-bold text-gray-800">
                    {interview.role}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {interview.experience} · {interview.roundType} ·{" "}
                    {interview.company}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-2 flex items-center gap-1.5">
                    <Calendar size={12} />
                    {new Date(interview.createdAt).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                      statusStyles[interview.status] || statusStyles["in-progress"]
                    }`}
                  >
                    {interview.status === "completed"
                      ? "Completed"
                      : "In progress"}
                  </span>
                  {interview.status === "completed" && (
                    <p className="text-2xl font-extrabold text-[#2E7D32] mt-2">
                      {interview.report?.overallScore ?? 0}
                      <span className="text-xs font-medium text-gray-400">
                        /100
                      </span>
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default InterviewHistory;
