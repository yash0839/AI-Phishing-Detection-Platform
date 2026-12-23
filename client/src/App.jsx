import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Placeholder from "./pages/Placeholder";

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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scanner" element={<Placeholder />} />
        <Route path="/history" element={<Placeholder />} />
        <Route path="/settings" element={<Placeholder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
