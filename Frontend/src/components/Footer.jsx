import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#E8F5E9] text-gray-700 py-12 px-4 border-t border-[#C8E6C9]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2 mb-3">
            <img src="/logo.svg" alt="AceRound logo" className="h-8 w-auto" />
            <span className="font-bold text-lg text-[#2E7D32]">AceRound</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed max-w-md">
            AceRound is an AI-powered interview preparation platform. Practice
            role-based mock interviews with resume-personalised questions,
            company presets and detailed downloadable reports.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-sm text-[#2E7D32] mb-3">Product</h4>
          <ul className="space-y-2 text-xs text-gray-600">
            <li>
              <Link to="/features" className="hover:text-[#2E7D32] transition">
                Features
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-[#2E7D32] transition">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/interview" className="hover:text-[#2E7D32] transition">
                Start Interview
              </Link>
            </li>
            <li>
              <Link
                to="/interview-history"
                className="hover:text-[#2E7D32] transition"
              >
                Interview History
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm text-[#2E7D32] mb-3">
            Company & Support
          </h4>
          <ul className="space-y-2 text-xs text-gray-600">
            <li>
              <Link to="/about" className="hover:text-[#2E7D32] transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#2E7D32] transition">
                Help / FAQ
              </Link>
            </li>
            <li>Email: support@aceround.ai</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 border-t border-[#C8E6C9] pt-6">
        © {new Date().getFullYear()} AceRound. All rights reserved. Built with
        the MERN stack & AI intelligence.
      </div>
    </footer>
  );
};

export default Footer;
