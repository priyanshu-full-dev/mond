import { Navigate } from "react-router-dom";
import { useUser } from "./Context/UserProvider";
import { getLocalStorage } from "./libs/utils";

const PrivateRoute = ({ children, role }) => {
  const { user: ctxUser } = useUser();
  const data = getLocalStorage();
  const user = ctxUser?.role ? ctxUser : data?.user;
  if (!user?.role || !role?.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default PrivateRoute;
