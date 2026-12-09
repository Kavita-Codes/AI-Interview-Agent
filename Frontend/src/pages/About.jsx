import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Rocket, Users, Target } from "lucide-react";

const VALUES = [
  {
    icon: Target,
    title: "Practice that reflects reality",
    desc: "Generic question banks prepare you for a quiz. AceRound prepares you for the conversation with personalised, role-aware and follow-up driven questions.",
  },
  {
    icon: Users,
    title: "Built for every candidate",
    desc: "Whether you are a fresher aiming for your first role or a senior targeting a switch, difficulty is calibrated to your experience level.",
  },
  {
    icon: Rocket,
    title: "Measure and improve",
    desc: "Feedback is only useful when it is measurable. Every session ends with clear scores, a skill radar and actionable next steps.",
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 py-14 text-center">
        <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#C8E6C9]">
          About AceRound
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
          Interview prep that actually{" "}
          <span className="text-[#2E7D32]">feels like the real thing</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          AceRound was built to close the gap between reading interview
          questions and actually performing in one. It turns your resume into a
          personalised interview, scores your answers like a hiring panel would,
          and hands you a report you can act on, all in minutes.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-[#F9FBF9] border border-[#E8F5E9] rounded-2xl p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="bg-[#2E7D32] rounded-3xl px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Your next interview deserves a rehearsal
          </h2>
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

export default About;
