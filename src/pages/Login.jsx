import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();
  const [uniqueId, setUniqueId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login({ uniqueId, password });
      navigate("/dashboard", { replace: true });
    } catch (errorMessage) {
      setError(errorMessage.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-layout">
      <CuteCard className="w-full max-w-md">
        <div className="mb-6">
          <p className="text-sm font-black uppercase text-mint">Cute Habit Tracker</p>
          <h1 className="mt-2 text-3xl font-black text-ink">Welcome back</h1>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="label" htmlFor="unique_id">
              Unique ID
            </label>
            <input
              id="unique_id"
              value={uniqueId}
              onChange={(event) => setUniqueId(event.target.value)}
              className="input"
              autoComplete="username"
              placeholder="bunny123"
            />
          </div>

          <div>
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input"
              autoComplete="current-password"
            />
          </div>

          {error ? <p className="alert">{error}</p> : null}

          <CuteButton className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </CuteButton>
        </form>

        <p className="mt-5 text-center text-sm font-semibold text-ink/65">
          New here?{" "}
          <Link className="text-berry underline-offset-4 hover:underline" to="/signup">
            Create an account
          </Link>
        </p>
      </CuteCard>
    </div>
  );
}

