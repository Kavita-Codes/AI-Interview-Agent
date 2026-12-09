import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Building2,
  Radar,
  FileDown,
  History,
  Sparkles,
  ShieldCheck,
  Target,
  Check,
  X,
} from "lucide-react";

const CORE_FEATURES = [
  {
    icon: FileText,
    title: "Resume-based questions",
    desc: "Upload your resume as PDF. AceRound reads it and generates questions that dig into your real projects, tools and achievements, not generic textbook questions.",
  },
  {
    icon: Building2,
    title: "Company & round presets",
    desc: "Simulate FAANG, product-based, startup or service-based hiring styles. Pick HR, technical, behavioural or system design rounds in one click.",
  },
  {
    icon: Radar,
    title: "Skill radar & scoring",
    desc: "Every answer is scored across technical depth, communication, confidence, problem solving and clarity, and visualised on a radar chart.",
  },
  {
    icon: FileDown,
    title: "Downloadable PDFs",
    desc: "Export the generated question paper and a full performance report as clean, print-ready PDF files from any device.",
  },
];

const EXTRA_FEATURES = [
  {
    icon: Sparkles,
    title: "Adaptive follow-ups",
    desc: "Questions escalate in difficulty and include follow-up style probes, mimicking a real interview conversation.",
  },
  {
    icon: History,
    title: "Progress tracking",
    desc: "Every session is stored so you can revisit past reports and watch your scores improve over time.",
  },
  {
    icon: Target,
    title: "Role-calibrated difficulty",
    desc: "Fresher, mid-level or senior: the depth of questioning is calibrated to your selected experience level.",
  },
  {
    icon: ShieldCheck,
    title: "Credits that stay yours",
    desc: "Start with 100 free credits. Each session costs only 10 credits, with no hidden charges.",
  },
];

const COMPARISON = [
  {
    label: "Question source",
    ace: "Built from your resume, target role and experience level",
    others: "The same fixed question bank for every user",
  },
  {
    label: "Set length",
    ace: "You choose 10, 20 or 30 questions per session",
    others: "A fixed set size you cannot change",
  },
  {
    label: "Feedback",
    ace: "Instant AI scoring with per-answer feedback",
    others: "Answer keys only, no scoring",
  },
  {
    label: "What to say",
    ace: "The ideal answer is shown for every question",
    others: "Rarely provided at all",
  },
  {
    label: "Company style",
    ace: "FAANG, product, startup, service-based and MNC presets",
    others: "One generic style for everyone",
  },
  {
    label: "Round types",
    ace: "HR, technical, behavioural, system design and mixed",
    others: "Mostly technical rounds only",
  },
  {
    label: "Output",
    ace: "Print-ready PDF report and question paper",
    others: "Screenshots, or nothing at all",
  },
  {
    label: "Progress",
    ace: "Every session stored with score trends",
    others: "Past attempts are not tracked",
  },
  {
    label: "Pricing",
    ace: "100 free credits, 10 credits per session, no subscription",
    others: "Monthly subscription plans",
  },
  {
    label: "Setup",
    ace: "Under a minute, nothing to install",
    others: "Long onboarding and sign-up walls",
  },
];

const Features = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#C8E6C9]">
          Features
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Everything you need to <span className="text-[#2E7D32]">ace the round</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          AceRound goes beyond generic question banks. It prepares you the way
          real interviews happen: personalised, timed and measurable.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-[#F9FBF9] border border-[#E8F5E9] rounded-2xl p-6 hover:shadow-md transition"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EXTRA_FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white border border-[#C8E6C9] rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <Icon size={20} className="text-[#2E7D32] mb-3" />
              <h3 className="font-semibold text-sm text-gray-800 mb-1">
                {title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-8">
          <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#C8E6C9]">
            Comparison
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
            How AceRound compares to other prep platforms
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Most platforms hand you a fixed question bank. AceRound runs an
            interview built around you, then tells you exactly what to improve.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#C8E6C9] rounded-2xl shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#2E7D32] text-white">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide">
                  What matters
                </th>
                <th className="px-5 py-4 text-sm font-bold">AceRound</th>
                <th className="px-5 py-4 text-sm font-semibold text-[#E8F5E9]">
                  Typical prep platforms
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, index) => (
                <tr
                  key={row.label}
                  className={index % 2 === 1 ? "bg-[#F9FBF9]" : "bg-white"}
                >
                  <td className="px-5 py-4 border-t border-[#E8F5E9] text-xs font-semibold text-gray-700 align-top">
                    {row.label}
                  </td>
                  <td className="px-5 py-4 border-t border-[#E8F5E9] align-top">
                    <span className="flex items-start gap-2 text-xs text-gray-800 leading-relaxed">
                      <Check
                        size={14}
                        className="text-[#2E7D32] shrink-0 mt-0.5"
                      />
                      {row.ace}
                    </span>
                  </td>
                  <td className="px-5 py-4 border-t border-[#E8F5E9] align-top">
                    <span className="flex items-start gap-2 text-xs text-gray-500 leading-relaxed">
                      <X size={14} className="text-gray-400 shrink-0 mt-0.5" />
                      {row.others}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-[#2E7D32] rounded-3xl px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to run your first AI interview?
          </h2>
          <p className="text-sm text-[#E8F5E9] mb-6">
            It takes under a minute. Your first session is on us with 100 free
            credits.
          </p>
          <button
            onClick={() => navigate("/interview")}
            className="bg-white text-[#2E7D32] font-semibold px-6 py-3 rounded-full shadow hover:bg-[#F1F8F5] transition cursor-pointer"
          >
            Start Interview
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
