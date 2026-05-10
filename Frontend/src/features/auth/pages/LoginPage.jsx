import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import { login, googleLogin, reset } from "../authSlice";

function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const { email, password } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      alert(message);
    }

    if (isSuccess || user) {
      navigate("/");
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
        {/* Animated Background Element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
        
        <div className="relative z-10 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black tracking-tighter dark:text-white">
              Welcome <span className="text-pink-500">Back</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Your cinematic journey continues here.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group/input">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={onChange}
                  placeholder="Email Address"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
                  required
                />
              </div>
              <div className="relative group/input">
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={onChange}
                  placeholder="Password"
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-vibrant py-4 text-lg font-bold shadow-xl shadow-pink-500/20"
            >
              {isLoading ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          <div className="relative flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs font-black uppercase tracking-widest text-gray-500">Or Continue With</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="flex justify-center py-2">
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  dispatch(googleLogin(credentialResponse.credential));
                }}
                onError={() => {
                  alert("Google Login Failed");
                }}
                theme="filled_black"
                shape="pill"
                size="large"
                text="continue_with"
                width="100%"
              />
            </div>

            <button
              onClick={() => {
                const demoUser = {
                  id: "demo-123",
                  name: "Demo User",
                  email: "demo@cinemood.ai",
                  avatar: "https://ui-avatars.com/api/?name=Demo+User&background=random&color=fff&size=128"
                };
                localStorage.setItem("user", JSON.stringify(demoUser));
                localStorage.setItem("token", "demo-token");
                window.location.reload();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-2 border-blue-500/30 flex items-center justify-center gap-3 hover:from-blue-600/30 hover:to-purple-600/30 transition-all group/demo mt-2"
            >
              <span className="text-xl">✨</span>
              <span className="font-bold text-blue-400">Quick Demo Login</span>
            </button>
          </div>

          <p className="text-center text-gray-500 dark:text-gray-400 font-bold">
            New here?{" "}
            <Link to="/signup" className="text-pink-500 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
