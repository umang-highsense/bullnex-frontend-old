// src/components/Login.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearAuthError, initializeAuth, loginUser } from "../../store/slices/authSlice";

interface Props {
  onClose: () => void;
}

const Login: React.FC<Props> = ({ onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  // src/components/Login.tsx
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter both account code and password");
      return;
    }

    try {
      const result = await dispatch(loginUser({
        accountcode: username,
        password,
        platform: "web"
      }));

      if (loginUser.fulfilled.match(result)) {
        if (rememberMe) {
          localStorage.setItem("role", result.payload.data.role);
          localStorage.setItem("accountname", result.payload.data.accountname);
          localStorage.setItem("sessionkey", result.payload.data.sessionkey);
          localStorage.setItem("userId", result.payload.data.userId);
          localStorage.setItem("rememberMe", "true");
        }
        localStorage.setItem("jwt", result.payload.data.token);

        // Dispatch initializeAuth to update the Redux state
        dispatch(initializeAuth());

        navigate("/");
        onClose();
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  useEffect(() => {
    if (error) {
      alert(error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] text-black dark:text-white rounded-lg shadow-lg p-8 w-full max-w-md relative">
        <button
          className="absolute top-4 right-4 text-2xl font-bold text-black dark:text-white"
          onClick={onClose}
        >
          ×
        </button>

        <form onSubmit={handleSubmit}>
          <h2 className="text-xl font-bold mb-4">Sign In</h2>

          {/* Account Code */}
            <div className="mb-4">
              <label className="block mb-1 text-lg font-medium">Account Code</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Account Code"
                className="w-full p-3 rounded uppercase bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

          {/* Password */}
          <div className="mb-4 relative">
            <label className="block mb-1 text-lg font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-3 pr-10 rounded bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-15 transform -translate-y-1/2 text-gray-600 dark:text-gray-300"
              tabIndex={-1}
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>

          {/* Remember Me */}
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="mr-2 w-4 h-4"
            />
            <span onClick={() => setRememberMe(!rememberMe)} className="cursor-pointer">
              Remember Me
            </span>
          </div>

          {/* Info */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            No real money involved. This is a virtual Trading Application for exchanging views on markets. This is for training purpose only Terms & Conditions*
          </p>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] dark:hover:bg-[#5245c2] text-white font-bold py-2 rounded ${loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            {loading ? "Signing In..." : "SIGN IN"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;