import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/redux/hooks";

const Superadmin = () => {
  // const { isAuthenticated, user } = useAppSelector((state) => state.session);

  // if (!isAuthenticated || !user) {
  //   return <Navigate to="/auth/login" replace />;
  // }

  return <Outlet />;
};

export default Superadmin;
