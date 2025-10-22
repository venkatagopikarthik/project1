
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";
import AdminDashboard from "../pages/admin/AdminDashboard";
import UserDashboard from "../pages/dashboard/UserDashboard";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <SignIn />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/admin",
    element: <AdminDashboard />,
  },
  {
    path: "/dashboard",
    element: <UserDashboard />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
