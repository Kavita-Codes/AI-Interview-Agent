import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    credits: "100 credits",
    highlight: false,
    perks: [
      "10 AI interview sessions",
      "Resume-based questions",
      "Skill radar & scoring",
      "PDF question paper & report",
    ],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "₹199",
    credits: "500 credits",
    highlight: true,
    perks: [
      "50 AI interview sessions",
      "All company & round presets",
      "Full interview history",
      "Priority AI responses",
    ],
    cta: "Go Pro",
  },
  {
    name: "Teams",
    price: "₹999",
    credits: "3000 credits",
    highlight: false,
    perks: [
      "300 AI interview sessions",
      "Bulk interview credits",
      "Ideal for placement cells",
      "Email support",
    ],
    cta: "Contact Us",
  },
];

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#C8E6C9]">
          Pricing
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Simple, credit-based <span className="text-[#2E7D32]">pricing</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          Each AI interview session costs 10 credits. Buy once, practice at your
          own pace. Credits never expire.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border flex flex-col ${
                plan.highlight
                  ? "bg-[#2E7D32] text-white border-[#2E7D32] shadow-lg"
                  : "bg-white text-gray-800 border-[#C8E6C9] shadow-sm"
              }`}
            >
              {plan.highlight && (
                <span className="self-start text-[10px] font-bold bg-white/20 px-2 py-1 rounded-full mb-3">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-3xl font-extrabold mb-1">{plan.price}</p>
              <p
                className={`text-xs mb-5 ${
                  plan.highlight ? "text-[#E8F5E9]" : "text-gray-500"
                }`}
              >
                {plan.credits}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 text-xs">
                    <Check
                      size={15}
                      className={
                        plan.highlight ? "text-white mt-0.5" : "text-[#2E7D32] mt-0.5"
                      }
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate("/interview")}
                className={`w-full py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                  plan.highlight
                    ? "bg-white text-[#2E7D32] hover:bg-[#F1F8F5]"
                    : "bg-[#2E7D32] text-white hover:bg-[#1B5E20]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-500 mt-8">
          Payments are configured by the workspace owner. Credits can be added
          manually or through the payment gateway of your choice.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
