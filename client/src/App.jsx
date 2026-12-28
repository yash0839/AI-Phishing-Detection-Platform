import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Placeholder from "./pages/Placeholder";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import History from "./pages/History";
import Scanner from "./pages/Scanner";

function HomeLayout() {
  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
  
<Routes>
  <Route path="/" element={<HomeLayout />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/scanner" element={<Scanner />} />
    <Route path="/history" element={<History />} />
    <Route path="/settings" element={<Placeholder />} />
  </Route>

  <Route element={<AdminRoute />}>
    <Route path="/admin" element={<AdminDashboard />} />
  </Route>
</Routes>

</BrowserRouter>
  );
}

export default App;
