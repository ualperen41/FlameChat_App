import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GuestRoute = ({ children }) => {
  const { user } = useAuth();
  if (user === undefined) return null;
  return !user ? children : <Navigate to="/" />;
};

export default GuestRoute;