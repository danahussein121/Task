import { useNavigate, useLocation } from "react-router-dom";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import Logo from '../assets/Logo.png';
import User from '../assets/user.png';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = location.state?.user;

  const handleSignOut = () => {
    navigate("/");
  };

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 190, 300, 250, 400, 350],
        borderColor: "#0089ED",
        backgroundColor: "rgba(0, 137, 237, 0.2)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="w-screen min-h-screen font-poppins relative flex">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 animate-gradient-bg -z-20"></div>

      <aside className="w-64 bg-white/20 backdrop-blur-md text-white min-h-screen p-6 fixed top-0 left-0 z-30 shadow-md">
        <div className="flex items-center gap-3 mb-8">
          <img src={Logo} alt="Logo" className="w-10 h-10" />
          <span className="font-bold text-xl">Company</span>
        </div>
        <nav className="flex flex-col gap-4 mt-4">
          <button className="hover:text-blue-200 transition text-left">Dashboard</button>
          <button className="hover:text-blue-200 transition text-left">Profile</button>
          <button className="hover:text-blue-200 transition text-left">Settings</button>
          <button className="hover:text-blue-200 transition text-left" onClick={handleSignOut}>Sign Out</button>
        </nav>
      </aside>

      <main className="flex-1 ml-64 pt-28 px-6 md:px-20">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={User}
            alt={user?.firstName || "User"}
            className="w-16 h-16 rounded-full border-2 border-white shadow-md"
          />
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-white text-sm md:text-base">Welcome back!</p>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Dashboard Overview</h1>
        <p className="text-white text-lg md:text-xl mb-8">
          This is your dashboard. Manage your account and explore features.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {["Users", "Orders", "Revenue"].map((widget, index) => (
            <div
              key={index}
              className="p-6 bg-white/20 rounded-2xl shadow-lg hover:scale-105 transition transform text-white"
            >
              <h3 className="text-2xl font-bold mb-2">{widget}</h3>
              <p>Example content for {widget}.</p>
            </div>
          ))}
        </div>

        <div className="bg-white/20 p-6 rounded-2xl shadow-lg text-white">
          <h3 className="text-2xl font-bold mb-4">Sales Overview</h3>
          <Line data={data} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
