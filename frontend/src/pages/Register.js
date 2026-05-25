import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/register",
        user
      );

      setMessage(res.data.message);
      setUser({
        fullname: "",
        username: "",
        email: "",
        password: "",
      });
      setTimeout(() => navigate("/login"), 800);
      console.log(res.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error registering user");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Register
        </h2>

        {message && (
          <p className="text-center text-sm text-green-600 mb-2">
            {message}
          </p>
        )}

        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          value={user.fullname}
          onChange={handleChange}
          className="border border-gray-300 rounded py-2 px-4 w-full mb-3"
          required
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={user.username}
          onChange={handleChange}
          className="border border-gray-300 rounded py-2 px-4 w-full mb-3"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          className="border border-gray-300 rounded py-2 px-4 w-full mb-3"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          className="border border-gray-300 rounded py-2 px-4 w-full mb-3"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
        >
          Register
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-green-600 hover:text-green-800">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
