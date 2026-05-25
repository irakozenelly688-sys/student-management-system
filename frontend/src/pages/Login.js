import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    id: null,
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
        "http://localhost:5000/login",
        user
      );

      setMessage(res.data.message);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
      console.log(res.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Invalid email or password");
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
          Login
        </h2>

        {message && (
          <p className="text-center text-sm text-red-600 mb-2">
            {message}
          </p>
        )}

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
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full"
        >
          Login
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          I Don't have an account?{" "}
          <Link to="/register" className="font-bold text-blue-600 hover:text-green-800">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
