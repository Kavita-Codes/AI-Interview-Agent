import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Auth from "../pages/Auth";
import { Lock } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const userData = useSelector((state) => state.user?.userData);
  const navigate = useNavigate();

  if (!userData) {
    return (
      <div className="min-h-screen bg-[#F9FBF9] flex flex-col items-center justify-center px-4">
        <div className="text-center mb-3">
          <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto mb-4">
            <Lock size={22} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Login required</h2>
          <p className="text-sm text-gray-600 mt-1">
            AceRound use karne ke liye Google se login karein.
          </p>
        </div>
        <Auth isOpen={true} onClose={() => navigate("/")} />
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
