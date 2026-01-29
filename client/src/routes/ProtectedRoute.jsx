import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({children,admin})=>{
  const {user} = useSelector(state=>state.auth);
  if(!user) return <Navigate to="/login"/>;
  if(admin && user.role!=="admin") return <Navigate to="/admin-login"/>;
  return children;
};

export default ProtectedRoute;
