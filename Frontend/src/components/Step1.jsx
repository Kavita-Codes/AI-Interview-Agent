import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
import api from "../utils/api";
import { FileText, Loader2, Sparkles, Upload } from "lucide-react";

const COMMON_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "DevOps Engineer",
  "Android Developer",
  "Product Manager",
  "UI/UX Designer",
  "QA Engineer",
];

const EXPERIENCE_LEVELS = [
  "Fresher",
  "0-1 years",
  "1-3 years",
  "3-5 years",
  "5-8 years",
  "8+ years",
];

const COMPANY_PRESETS = [
  "General",
  "FAANG / Big Tech",
  "Product-based",
  "Startup",
  "Service-based",
  "MNC",
];

const ROUND_TYPES = [
  "Technical",
  "HR",
  "Behavioural",
  "System Design",
  "Mixed",
];

const QUESTION_COUNTS = [10, 20, 30];

const Step1 = ({ onStart }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user?.userData);

  const fileInputRef = useRef(null);

  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [company, setCompany] = useState(COMPANY_PRESETS[0]);
  const [roundType, setRoundType] = useState(ROUND_TYPES[0]);
  const [questionCount, setQuestionCount] = useState(QUESTION_COUNTS[0]);
  const [resumeText, setResumeText] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [parsing, setParsing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please upload your resume as a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    setError("");
    setParsing(true);
    try {
      const { data } = await api.post("/api/interview/resume", formData);
      setResumeText(data.text);
      setResumeName(file.name);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not read the resume. Try again."
      );
      setResumeName("");
    } finally {
      setParsing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleStart = async () => {
    if (!role.trim() || !experience) {
      setError("Please enter a role and select your experience level.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/api/interview/generate", {
        role: role.trim(),
        experience,
        company,
        roundType,
        resumeText,
        questionCount,
      });

      if (userData) {
        dispatch(setUserData({ ...userData, credits: data.credits }));
      }

      onStart(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to generate questions. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-[#C8E6C9]">
          Step 1 of 3 · Setup
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
          Configure your AI interview
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Har session 10 credits use karta hai. Aapke paas abhi{" "}
          <span className="font-semibold text-[#2E7D32]">
            {userData?.credits ?? 0}
          </span>{" "}
          credits hain.
        </p>
      </div>

      <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Target role
            </label>
            <input
              type="text"
              list="role-options"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Frontend Developer"
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50]"
            />
            <datalist id="role-options">
              {COMMON_ROLES.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Experience level
            </label>
            <select
              value={experience}
              onChange={(event) => setExperience(event.target.value)}
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50] bg-white"
            >
              <option value="">Select experience</option>
              {EXPERIENCE_LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Company preset
            </label>
            <select
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50] bg-white"
            >
              {COMPANY_PRESETS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Round type
            </label>
            <select
              value={roundType}
              onChange={(event) => setRoundType(event.target.value)}
              className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4CAF50] bg-white"
            >
              {ROUND_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Number of questions
          </label>
          <div className="flex gap-2">
            {QUESTION_COUNTS.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setQuestionCount(count)}
                className={`flex-1 text-sm font-semibold py-2 rounded-lg border transition cursor-pointer ${
                  questionCount === count
                    ? "bg-[#2E7D32] text-white border-[#2E7D32]"
                    : "bg-white text-gray-600 border-[#C8E6C9] hover:bg-[#F1F8F5]"
                }`}
              >
                {count} questions
              </button>
            ))}
          </div>
        </div>

        <div className="border border-dashed border-[#C8E6C9] rounded-xl p-4 bg-[#F9FBF9]">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-[#2E7D32]" />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Resume-based questions (optional)
                </p>
                <p className="text-xs text-gray-500">
                  Upload your resume PDF to get personalised questions.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={parsing}
              className="flex items-center gap-1.5 text-xs font-semibold bg-white border border-[#C8E6C9] text-[#2E7D32] px-3 py-2 rounded-lg hover:bg-[#F1F8F5] transition disabled:opacity-60 cursor-pointer"
            >
              {parsing ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Upload size={14} />
              )}
              {parsing ? "Reading..." : "Upload PDF"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={handleResumeUpload}
            />
          </div>

          {resumeName && (
            <p className="text-xs text-[#2E7D32] mt-3">
              ✓ {resumeName} read successfully.
            </p>
          )}

          <textarea
            value={resumeText}
            onChange={(event) => setResumeText(event.target.value)}
            rows={3}
            placeholder="Or paste a short resume / project summary here (optional)"
            className="mt-3 w-full border border-[#C8E6C9] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#4CAF50] resize-none"
          />
        </div>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          onClick={handleStart}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-60 text-white font-semibold py-3 rounded-full shadow transition cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating your questions...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Generate Questions
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Step1;
