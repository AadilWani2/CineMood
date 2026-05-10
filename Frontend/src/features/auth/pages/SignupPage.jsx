import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import { register, googleLogin, reset } from "../authSlice";

function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const { name, email, password, confirmPassword } = formData;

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

    if (password !== confirmPassword) {
      alert("Passwords do not match");
    } else {
      dispatch(register({ name, email, password }));
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
        
        <div className="relative z-10 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black tracking-tighter dark:text-white">
              Start Your <span className="text-pink-500">Voyage</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Join the community of cinema lovers.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={name}
              onChange={onChange}
              placeholder="Full Name"
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
              required
            />
            <input
              type="email"
              name="email"
              value={email}
              onChange={onChange}
              placeholder="Email Address"
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
              required
            />
            <input
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              placeholder="Password (Min. 6 chars)"
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={onChange}
              placeholder="Confirm Password"
              className="w-full px-6 py-4 rounded-2xl bg-white/5 border-2 border-white/10 dark:text-white focus:border-pink-500/50 outline-none transition-all placeholder:text-gray-500"
              required
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-vibrant py-4 mt-4 text-lg font-bold shadow-xl shadow-pink-500/20"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="relative flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs font-black uppercase tracking-widest text-gray-500">Or Join With</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                dispatch(googleLogin(credentialResponse.credential));
              }}
              onError={() => {
                alert("Google Signup Failed");
              }}
              theme="filled_black"
              shape="pill"
              size="large"
              text="signup_with"
            />
          </div>

          <p className="text-center text-gray-500 dark:text-gray-400 font-bold">
            Already have an account?{" "}
            <Link to="/login" className="text-pink-500 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
