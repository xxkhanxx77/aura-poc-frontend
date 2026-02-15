import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CareerPage from "./pages/CareerPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500" />
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<CareerPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
    </div>
  );
}
