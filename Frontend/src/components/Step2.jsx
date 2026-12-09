import { useEffect, useMemo, useState } from "react";
import api from "../utils/api";
import { downloadQuestionsPdf } from "../utils/pdf";
import { Clock, Download, Loader2, Send } from "lucide-react";

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};

const difficultyStyles = {
  Easy: "bg-green-50 text-green-700 border-green-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Hard: "bg-red-50 text-red-700 border-red-200",
};

const Step2 = ({ interviewData, onFinish }) => {
  const questions = interviewData?.questions || [];

  const [answers, setAnswers] = useState(() =>
    questions.map(() => "")
  );
  const [current, setCurrent] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const answeredCount = useMemo(
    () => answers.filter((answer) => answer.trim()).length,
    [answers]
  );

  const activeQuestion = questions[current];

  const updateAnswer = (value) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = value;
      return next;
    });
  };

  const handleDownloadQuestions = () => {
    downloadQuestionsPdf({
      role: interviewData?.role,
      experience: interviewData?.experience,
      company: interviewData?.company,
      roundType: interviewData?.roundType,
      questions,
    });
  };

  const handleSubmit = async () => {
    setError("");
    setSubmitting(true);
    try {
      const payload = answers.map((answer, index) => ({ index, answer }));
      const { data } = await api.post(
        `/api/interview/${interviewData.interviewId}/submit`,
        { answers: payload }
      );
      onFinish(data.interview);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to evaluate your interview. Please try again."
      );
      setSubmitting(false);
    }
  };

  if (!activeQuestion) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-600">
        No questions found for this interview.
      </div>
    );
  }

  const isLast = current === questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div className="text-sm text-gray-600">
          <span className="font-semibold text-gray-800">
            {interviewData?.role}
          </span>{" "}
          · {interviewData?.roundType} · {interviewData?.company}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-sm text-gray-700 bg-white border border-[#C8E6C9] px-3 py-1.5 rounded-full">
            <Clock size={14} className="text-[#2E7D32]" />
            {formatTime(seconds)}
          </span>
          <button
            onClick={handleDownloadQuestions}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#2E7D32] bg-white border border-[#C8E6C9] px-3 py-2 rounded-lg hover:bg-[#F1F8F5] transition cursor-pointer"
          >
            <Download size={14} />
            Questions PDF
          </button>
        </div>
      </div>

      <div className="w-full h-2 bg-[#E8F5E9] rounded-full mb-5 overflow-hidden">
        <div
          className="h-full bg-[#4CAF50] transition-all"
          style={{
            width: `${((current + 1) / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-8 h-8 rounded-full text-xs font-semibold border transition cursor-pointer ${
              index === current
                ? "bg-[#2E7D32] text-white border-[#2E7D32]"
                : answers[index].trim()
                  ? "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]"
                  : "bg-white text-gray-500 border-[#C8E6C9]"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
            Question {current + 1} / {questions.length}
          </span>
          <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
            {activeQuestion.category}
          </span>
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
              difficultyStyles[activeQuestion.difficulty] ||
              difficultyStyles.Medium
            }`}
          >
            {activeQuestion.difficulty}
          </span>
        </div>

        <p className="text-base font-semibold text-gray-800 mb-4 leading-relaxed">
          {activeQuestion.question}
        </p>

        <textarea
          value={answers[current]}
          onChange={(event) => updateAnswer(event.target.value)}
          rows={7}
          placeholder="Type your answer here. Be specific and structured: mention examples, trade-offs and outcomes."
          className="w-full border border-[#C8E6C9] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#4CAF50] resize-none"
        />

        <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
          <span>{answers[current].trim().length} characters</span>
          <span>
            {answeredCount} / {questions.length} answered
          </span>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mt-4">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between gap-3 mt-5">
        <button
          onClick={() => setCurrent((prev) => Math.max(0, prev - 1))}
          disabled={current === 0}
          className="text-sm font-semibold text-gray-600 border border-[#C8E6C9] bg-white px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] disabled:opacity-40 transition cursor-pointer"
        >
          Previous
        </button>

        {isLast ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-full shadow transition cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Evaluating...
              </>
            ) : (
              <>
                <Send size={16} />
                Submit Interview
              </>
            )}
          </button>
        ) : (
          <button
            onClick={() =>
              setCurrent((prev) => Math.min(questions.length - 1, prev + 1))
            }
            className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold px-6 py-2.5 rounded-full shadow transition cursor-pointer"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};

export default Step2;
