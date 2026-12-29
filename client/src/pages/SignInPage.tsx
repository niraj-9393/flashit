
import { useContext, useState, type FormEvent } from "react";
import { Eye, EyeOff, Zap } from "lucide-react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router";
import { backendUrl } from "@/lib/constants";
import { AuthContext } from "@/context/authContext";

type LocationState = {
  from?: string;
};

function SigninPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useContext(AuthContext);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${backendUrl}/auth/signin`,
        { userName, password },
        { withCredentials: true }
      );

      auth?.setUser(response.data.data ?? null);

      const state = location.state as LocationState | null;
      const requestedLocation =
        state?.from && state.from.startsWith("/") && !state.from.startsWith("//")
          ? state.from
          : "/";

      navigate(requestedLocation, { replace: true });
    } catch (requestError) {
      if (axios.isAxiosError(requestError)) {
        setError(
          requestError.response?.data?.message ??
            "Unable to sign in. Please try again."
        );
      } else {
        setError("Unable to sign in. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f7f2] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
        <Link
          to="/"
          className="mx-auto mb-8 flex w-fit items-center gap-1 text-3xl font-bold text-gray-950"
          aria-label="Flashit home"
        >
          flashit<span className="text-green-600">.</span>
          <Zap className="ml-1 text-green-600" size={18} fill="currentColor" />
        </Link>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-2 text-sm text-gray-500">
            Sign in to continue shopping
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="userName" className="text-sm font-medium text-gray-700">
              Email or phone number
            </label>
            <input
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              type="text"
              id="userName"
              placeholder="Enter your email or phone number"
              autoComplete="username"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              required
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative w-full">
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 transition hover:text-gray-800"
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            state={location.state}
            className="font-semibold text-green-600 hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default SigninPage;