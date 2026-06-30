import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const { currentUser, signup } = useAuth();
  const navigate = useNavigate();
  const [uniqueId, setUniqueId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
      await signup({ uniqueId, password, confirmPassword });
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
          <p className="text-sm font-black uppercase text-berry">Cute Habit Tracker</p>
          <h1 className="mt-2 text-3xl font-black text-ink">Create your account</h1>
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
              autoComplete="new-password"
            />
          </div>

          <div>
            <label className="label" htmlFor="confirm_password">
              Confirm password
            </label>
            <input
              id="confirm_password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="input"
              autoComplete="new-password"
            />
          </div>

          {error ? <p className="alert">{error}</p> : null}

          <CuteButton className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Sign up"}
          </CuteButton>
        </form>

        <p className="mt-5 text-center text-sm font-semibold text-ink/65">
          Already have an account?{" "}
          <Link className="text-berry underline-offset-4 hover:underline" to="/login">
            Log in
          </Link>
        </p>
      </CuteCard>
    </div>
  );
}

