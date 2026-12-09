import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReportView from "../components/ReportView";
import api from "../utils/api";
import { downloadQuestionsPdf } from "../utils/pdf";
import { Loader2, ArrowLeft, Download } from "lucide-react";

const InterviewReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/api/interview/${id}`);
        setInterview(data.interview);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load this interview."
        );
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <button
            onClick={() => navigate("/interview-history")}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#2E7D32] transition cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to history
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-24 text-gray-500">
            <Loader2 size={20} className="animate-spin mr-2" />
            Loading interview...
          </div>
        )}

        {!loading && error && (
          <div className="max-w-4xl mx-auto px-4 py-10">
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && interview && interview.status === "completed" && (
          <ReportView
            interview={interview}
            actions={
              <button
                onClick={() => navigate("/interview")}
                className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
              >
                New Interview
              </button>
            }
          />
        )}

        {!loading && !error && interview && interview.status !== "completed" && (
          <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="bg-white border border-[#E8F5E9] rounded-2xl p-8 text-center">
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                This interview was not completed
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Questions were generated for <strong>{interview.role}</strong>{" "}
                but it was never submitted for evaluation. You can still
                download the question paper.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => downloadQuestionsPdf(interview)}
                  className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition cursor-pointer"
                >
                  <Download size={16} />
                  Download Questions PDF
                </button>
                <button
                  onClick={() => navigate("/interview")}
                  className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
                >
                  Start New Interview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default InterviewReport;
