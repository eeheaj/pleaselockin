import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <section className="mx-auto mt-24 max-w-md rounded-lg bg-white/90 p-8 text-center shadow-soft">
        <p className="text-sm font-semibold text-ink/70">Loading your tracker...</p>
      </section>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

