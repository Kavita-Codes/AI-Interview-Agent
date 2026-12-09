import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { setUserData } from "../redux/userSlice";
import Auth from "../pages/Auth";
import api from "../utils/api";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [showCreditPopup, setShowCreditPopup] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.user?.userData);

  const userName = userData?.name || "User";
  const userInitial = userData?.name
    ? userData.name.trim().slice(0, 1).toUpperCase()
    : "U";

  const handleCreditClick = () => {
    if (!userData) {
      setShowAuthModal(true);
      return;
    }
    setShowCreditPopup((prev) => !prev);
    setShowProfileDropdown(false);
  };

  const handleProfileClick = () => {
    if (!userData) {
      setShowAuthModal(true);
      return;
    }
    setShowProfileDropdown((prev) => !prev);
    setShowCreditPopup(false);
  };

  const handleLogout = async () => {
    try {
      await api.get("/api/auth/logout");
      dispatch(setUserData(null));
      setShowCreditPopup(false);
      setShowProfileDropdown(false);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const goTo = (path) => {
    setShowMobileMenu(false);
    navigate(path);
  };

  return (
    <>
      <nav className="w-full bg-[#E8F5E9] shadow-md px-6 py-4 flex items-center justify-between relative">
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => goTo("/")}
        >
          <img src="/logo.svg" alt="AceRound logo" className="h-8 w-auto" />
          <span className="font-bold text-lg text-[#2E7D32]">AceRound</span>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-[#2E7D32]"
                    : "text-gray-600 hover:text-[#2E7D32]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center space-x-3 relative">
          <button
            onClick={() => goTo("/interview")}
            className="hidden sm:inline-block bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-sm transition cursor-pointer"
          >
            Start Interview
          </button>

          <div className="relative">
            <button
              onClick={handleCreditClick}
              className="flex items-center space-x-1 bg-white border border-[#C8E6C9] px-3 py-1.5 rounded-full shadow-sm hover:bg-[#F1F8F5] transition cursor-pointer"
            >
              <span className="text-xs font-semibold bg-[#C8E6C9] text-[#2E7D32] w-5 h-5 rounded-full flex items-center justify-center">
                ₹
              </span>
              <span className="text-sm font-medium text-gray-700">
                {userData?.credits ?? 0}
              </span>
            </button>

            {showCreditPopup && userData && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-[#C8E6C9] rounded-lg shadow-lg p-4 z-50">
                <h3 className="text-sm font-bold text-gray-800 mb-2">
                  Buy More Credits
                </h3>
                <p className="text-xs text-gray-600 mb-3">
                  Har interview session 10 credits use karta hai. Recharge
                  karke practice jaari rakhein.
                </p>
                <button
                  onClick={() => {
                    setShowCreditPopup(false);
                    navigate("/pricing");
                  }}
                  className="w-full bg-[#4CAF50] text-white text-xs font-semibold py-2 rounded hover:bg-[#43A047] transition cursor-pointer"
                >
                  View Credit Plans
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={handleProfileClick}
              className="w-8 h-8 bg-[#2E7D32] text-white font-semibold rounded-full flex items-center justify-center text-sm shadow-sm focus:outline-none cursor-pointer"
            >
              {userInitial}
            </button>

            {showProfileDropdown && userData && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-[#C8E6C9] rounded-lg shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-bold text-gray-800 truncate">
                    {userName}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowProfileDropdown(false);
                    navigate("/interview-history");
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-[#F1F8F5] cursor-pointer"
                >
                  Interview History
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowMobileMenu((prev) => !prev)}
            className="md:hidden text-[#2E7D32] text-xl leading-none cursor-pointer"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {showMobileMenu && (
        <div className="md:hidden bg-white border-b border-[#C8E6C9] px-6 py-3 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setShowMobileMenu(false)}
              className={({ isActive }) =>
                `text-sm font-medium ${
                  isActive ? "text-[#2E7D32]" : "text-gray-600"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => goTo("/interview")}
            className="bg-[#2E7D32] text-white text-xs font-semibold px-4 py-2 rounded-full w-full cursor-pointer"
          >
            Start Interview
          </button>
        </div>
      )}

      <Auth isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Navbar;
