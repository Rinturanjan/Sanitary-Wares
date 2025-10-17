import Navbar from "./components/NavBar.jsx";
import AppRoutes from "./routes.jsx";
import InitializeAuth from "./pages/Auth/InitializeAuth.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <>
      <Navbar />
      <AppRoutes />
      <InitializeAuth />
      <ToastContainer />
    </>
  );
}
