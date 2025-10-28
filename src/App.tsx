import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "./redux/hooks";

function App() {
  // const { isAuthenticated, user, token } = useAppSelector(
  //   (state) => state.session
  // );
  // const location = useLocation();
  // console.log(user, isAuthenticated, token);

  // if (location.pathname === "/") {
  //   console.log("Navigating");
  //   if (isAuthenticated && user) {
  //     console.log("Navigating");
  //     return <Navigate to={`/${user.role}/dashboard`} replace />;
  //   }
  //   return <Navigate to="/auth/login" replace />;
  // }
  // if (isAuthenticated && user) {
  //   return <Outlet />;
  // }
  return <Outlet />;
}

export default App;
