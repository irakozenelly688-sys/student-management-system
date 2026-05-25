import { Link } from "react-router-dom";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <div className="flex space-x-2">
            <Link
              to="/dashboard"
              className="rounded bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
            >
              Dashboard
            </Link>
            <button
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
              className="rounded bg-gray-800 px-4 py-2 text-sm font-bold text-white hover:bg-gray-900"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="rounded bg-white p-6 shadow-md">
          <h3 className="text-xl font-semibold mb-4">User Profile</h3>
          <div className="space-y-3">
            <p>
              <strong>Full Name:</strong> {user?.fullname}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
          </div>

          <div className="mt-6 pt-6 border-t">
            <h4 className="font-medium mb-2">Account Actions</h4>
            <button
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
              className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;