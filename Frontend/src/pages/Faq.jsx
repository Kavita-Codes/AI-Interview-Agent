import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What exactly is AceRound?",
    a: "AceRound is an AI-powered interview preparation platform. It generates role-specific interview questions, lets you answer them, then evaluates your responses and gives you a scored report you can download as a PDF.",
  },
  {
    q: "How do resume-based questions work?",
    a: "Upload your resume as a PDF. AceRound extracts the text and feeds it to the AI so it can ask questions about your actual projects, tools and achievements instead of generic questions.",
  },
  {
    q: "What are company presets?",
    a: "Company presets change the style and depth of questioning to match a hiring pattern, for example FAANG-style, product-based, startup or service-based. Pick a preset plus a round type (HR, technical, behavioural, system design) and the AI tailors the session.",
  },
  {
    q: "How many credits does a session cost?",
    a: "Each interview session costs 10 credits. New accounts start with 100 free credits, so you can run up to 10 sessions for free.",
  },
  {
    q: "Can I download the questions and the report?",
    a: "Yes. Every session can be exported as a question paper PDF and a full performance report PDF, including your scores, a skill radar breakdown, strengths, weaknesses and per-question feedback.",
  },
  {
    q: "Where is my interview history stored?",
    a: "All completed sessions are saved to your account. Open Interview History from the navbar to revisit any past report.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-3xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#C8E6C9]">
            Help / FAQ
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Frequently asked <span className="text-[#2E7D32]">questions</span>
          </h1>
          <p className="text-gray-600 text-sm">
            Everything about sessions, credits, resumes and reports.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="border border-[#C8E6C9] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-[#F9FBF9] hover:bg-[#F1F8F5] transition cursor-pointer"
                >
                  <span className="text-sm font-semibold text-gray-800">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#2E7D32] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed bg-white">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-sm text-gray-600">
          Still have a question? Email us at{" "}
          <span className="text-[#2E7D32] font-semibold">
            support@aceround.ai
          </span>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Faq;
