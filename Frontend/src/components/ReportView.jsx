import SkillRadar from "./SkillRadar";
import {
  downloadQuestionsPdf,
  downloadReportPdf,
  openQuestionsPdf,
  openReportPdf,
} from "../utils/pdf";
import { Download, ThumbsUp, TrendingUp, Lightbulb } from "lucide-react";

const ScoreRing = ({ value }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative w-32 h-32">
      <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="#E8F5E9"
          strokeWidth="12"
        />
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="#2E7D32"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold text-[#2E7D32]">
          {clamped}
        </span>
        <span className="text-[10px] text-gray-500 font-medium">/ 100</span>
      </div>
    </div>
  );
};

const scoreLabel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Strong";
  if (score >= 50) return "Average";
  return "Needs work";
};

const listBlock = (title, items, Icon, tone) => (
  <div className="bg-[#F9FBF9] border border-[#E8F5E9] rounded-2xl p-5">
    <div className="flex items-center gap-2 mb-3">
      <Icon size={16} className={tone} />
      <h3 className="font-bold text-sm text-gray-800">{title}</h3>
    </div>
    {items && items.length ? (
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-xs text-gray-600 leading-relaxed flex gap-2"
          >
            <span className="text-[#4CAF50]">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-xs text-gray-400">No data available.</p>
    )}
  </div>
);

const ReportView = ({ interview, actions }) => {
  if (!interview) return null;

  const report = interview.report || {};
  const skills = report.skills || {};
  const questions = interview.questions || [];

  const skillRows = [
    ["Technical", skills.technical],
    ["Communication", skills.communication],
    ["Confidence", skills.confidence],
    ["Problem Solving", skills.problemSolving],
    ["Clarity", skills.clarity],
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <ScoreRing value={report.overallScore} />
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-2">
              {scoreLabel(report.overallScore)}
            </span>
            <h1 className="text-xl md:text-2xl font-extrabold text-gray-900">
              {interview.role}
            </h1>
            <p className="text-xs text-gray-600 mt-1">
              {interview.experience} · {interview.roundType} ·{" "}
              {interview.company}
            </p>
            {report.summary && (
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                {report.summary}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6 justify-center sm:justify-start">
          <button
            onClick={() => downloadReportPdf(interview)}
            className="flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow transition cursor-pointer"
          >
            <Download size={16} />
            Download Report PDF
          </button>
          <button
            onClick={() => downloadQuestionsPdf(interview)}
            className="flex items-center gap-2 bg-white border border-[#C8E6C9] text-[#2E7D32] text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#F1F8F5] transition cursor-pointer"
          >
            <Download size={16} />
            Download Questions PDF
          </button>
          {actions}
        </div>

        <p className="text-xs text-gray-500 mt-3 text-center sm:text-left">
          Download blocked by the browser?{" "}
          <button
            type="button"
            onClick={() => openReportPdf(interview)}
            className="font-semibold text-[#2E7D32] underline cursor-pointer"
          >
            Open report PDF
          </button>{" "}
          or{" "}
          <button
            type="button"
            onClick={() => openQuestionsPdf(interview)}
            className="font-semibold text-[#2E7D32] underline cursor-pointer"
          >
            open questions PDF
          </button>{" "}
          in a new tab instead.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-5">
          <h3 className="font-bold text-sm text-gray-800 mb-2 text-center">
            Skill Radar
          </h3>
          <SkillRadar skills={skills} />
        </div>

        <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-5">
          <h3 className="font-bold text-sm text-gray-800 mb-4">
            Score breakdown
          </h3>
          <div className="space-y-4">
            {skillRows.map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">{label}</span>
                  <span className="font-semibold text-gray-800">
                    {value ?? 0}
                  </span>
                </div>
                <div className="w-full h-2 bg-[#E8F5E9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4CAF50]"
                    style={{ width: `${Math.min(100, Number(value) || 0)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {listBlock("Strengths", report.strengths, ThumbsUp, "text-[#2E7D32]")}
        {listBlock(
          "Areas to improve",
          report.weaknesses,
          TrendingUp,
          "text-amber-600"
        )}
        {listBlock(
          "Suggestions",
          report.suggestions,
          Lightbulb,
          "text-[#4CAF50]"
        )}
      </div>

      <div className="bg-white border border-[#E8F5E9] rounded-2xl shadow-sm p-6">
        <h3 className="font-bold text-sm text-gray-800 mb-4">
          Question-wise review
        </h3>
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div
              key={index}
              className="border border-[#E8F5E9] rounded-xl p-4 bg-[#F9FBF9]"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="text-sm font-semibold text-gray-800">
                  Q{index + 1}. {question.question}
                </p>
                <span className="shrink-0 text-xs font-bold text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                  {question.score ?? 0}/100
                </span>
              </div>
              {question.userAnswer ? (
                <p className="text-xs text-gray-600 mb-2">
                  <span className="font-semibold text-gray-700">
                    Your answer:{" "}
                  </span>
                  {question.userAnswer}
                </p>
              ) : (
                <p className="text-xs text-gray-400 mb-2">
                  Not answered.
                </p>
              )}
              {question.feedback && (
                <p className="text-xs text-gray-600">
                  <span className="font-semibold text-gray-700">
                    Feedback:{" "}
                  </span>
                  {question.feedback}
                </p>
              )}
              {question.expectedAnswer && (
                <div className="mt-3 bg-[#E8F5E9] border border-[#C8E6C9] rounded-lg p-3">
                  <p className="text-xs font-semibold text-[#2E7D32] mb-1">
                    Ideal answer (what you should say)
                  </p>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {question.expectedAnswer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportView;
