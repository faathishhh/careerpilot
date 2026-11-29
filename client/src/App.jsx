import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import JobTracker from "./pages/JobTracker";
import ResumeBuilder from "./pages/ResumeBuilder";

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#0B1220",
            color: "#fff",
            borderRadius: "12px",
            padding: "14px 18px",
          },
        }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={< Dashboard />} />
        <Route path="/job-tracker" element={<JobTracker />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
      </Routes>

    </BrowserRouter>
  );
};

export default App;