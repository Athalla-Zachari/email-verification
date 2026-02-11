import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [secretData, setSecretData] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Invalid credential!");
      navigate("/");
      return;
    }
    try {
      const response = await axios.get("http://localhost:5000/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(response.data.user);
      setSecretData(response.data.secretData);
    } catch (err) {
      console.error("Error fetching data: ", err);

      if (
        err.response &&
        (err.response.status === 401 || err.response.status === 403)
      ) {
        toast.error("Session enden, please relog!");
        localStorage.removeItem("token");
        navigate("/");
      } else {
        toast.error("internal server error");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.info("Berhasil Logout!!");
    navigate("/");
  };

  return (
    <div className=" min-h-screen min-w-screen bg-gray-100 font-sans text-gray-900">
      <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">MyApp Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 hover:cursor-pointer text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          Logout
        </button>
      </nav>

      {/* Konten Utama */}
      <main className="max-w-4xl mx-auto mt-10 p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {user ? (
            <>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div className=" text-left">
                  <h2 className="text-2xl font-bold">Halo, {user.name}! 👋</h2>
                  <p className="text-gray-500">{user.email}</p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-green-800 mb-2">
                  Status: ✅ Verified
                </h3>
                <p className="text-green-700">
                  You are logged in (Protected Route).
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300">
                <h3 className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-2">
                  Secret Message:
                </h3>
                <p className="text-lg font-mono text-gray-800">
                  "{secretData}"
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500 animate-pulse">
                Memuat data dashboard...
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
      
