
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export const RutaPrivada = () => {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export const RutaPublica = () => {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;

  return user ? <Navigate to="/home" replace /> : <Outlet />;
};
