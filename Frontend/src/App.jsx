import { useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "./utils/api";
import { setUserData } from "./redux/userSlice.js";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Faq from "./pages/Faq";
import About from "./pages/About";
import InterviewPage from "./pages/InterviewPage";
import InterviewHistory from "./pages/InterviewHistory";
import InterviewReport from "./pages/InterviewReport";
import ProtectedRoute from "./components/ProtectedRoute";

const AuthRoute = () => {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.user?.userData);

  if (userData) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F9FBF9] flex items-center justify-center">
      <Auth isOpen={true} onClose={() => navigate("/")} />
    </div>
  );
};

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-extrabold text-[#2E7D32] mb-3">404</h1>
      <p className="text-gray-600 mb-6">
        The page you are looking for does not exist.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold px-6 py-2.5 rounded-full transition cursor-pointer"
      >
        Back to Home
      </button>
    </div>
  );
};

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await api.get("/api/user/me");
        dispatch(setUserData(result.data));
      } catch {
        dispatch(setUserData(null));
      }
    };

    getUser();
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/about" element={<About />} />
      <Route path="/auth" element={<AuthRoute />} />
      <Route
        path="/interview"
        element={
          <ProtectedRoute>
            <InterviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview-history"
        element={
          <ProtectedRoute>
            <InterviewHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview/:id"
        element={
          <ProtectedRoute>
            <InterviewReport />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
