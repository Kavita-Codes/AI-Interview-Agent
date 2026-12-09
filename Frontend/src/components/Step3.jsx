import { useNavigate } from "react-router-dom";
import ReportView from "./ReportView";
import { RotateCcw, History, Home } from "lucide-react";

const Step3 = ({ report, onRestart }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 pt-10 text-center">
        <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-[#C8E6C9]">
          Step 3 of 3 · Report
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
          Your interview report is ready
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Review your scores, download the PDFs and keep improving.
        </p>
      </div>

      <ReportView
        interview={report}
        actions={
          <>
            <button
              onClick={onRestart}
              className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
            >
              <RotateCcw size={16} />
              Retake
            </button>
            <button
              onClick={() => navigate("/interview-history")}
              className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
            >
              <History size={16} />
              History
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
            >
              <Home size={16} />
              Home
            </button>
          </>
        }
      />
    </div>
  );
};

export default Step3;
