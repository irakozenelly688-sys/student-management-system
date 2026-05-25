import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <div className="w-64 bg-blue-700 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">
          Student Panel
        </h1>

        <ul className="space-y-4">
          <li>
            <Link to="/dashboard" className="block hover:bg-blue-800 p-2 rounded">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/students" className="block hover:bg-blue-800 p-2 rounded">
              Students
            </Link>
          </li>
          <li>
            <Link to="/courses" className="block hover:bg-blue-800 p-2 rounded">
              Courses
            </Link>
          </li>
          <li>
            <Link to="/settings" className="block hover:bg-blue-800 p-2 rounded">
              Settings
            </Link>
          </li>
        </ul>

        <button
          onClick={handleLogout}
          className="mt-10 bg-red-500 hover:bg-red-700 px-4 py-2 rounded w-full"
        >
          Logout
        </button>
      </div>

      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold mb-6">
          Welcome to Dashboard
        </h2>

        <div className="bg-white p-6 rounded shadow-md">
          <h3 className="text-xl font-semibold mb-3">
            User Information
          </h3>

          <p>
            <strong>Full Name:</strong> {user?.fullname}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;