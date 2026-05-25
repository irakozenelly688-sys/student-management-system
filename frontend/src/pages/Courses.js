import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const emptyCourse = {
  name: "",
  code: "",
  description: "",
};

function Courses() {
  const [course, setCourse] = useState(emptyCourse);
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/courses");
      setCourses(res.data);
    } catch (error) {
      setMessage("Could not load courses");
      console.log(error);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/courses", course);
      setMessage(res.data.message);
      setCourse(emptyCourse);
      await loadCourses();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error adding course");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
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

        <form
          onSubmit={handleSubmit}
          className="mb-6 grid gap-3 rounded bg-white p-5 shadow-md md:grid-cols-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Course name"
            value={course.name}
            onChange={handleChange}
            className="rounded border border-gray-300 px-4 py-2"
            required
          />

          <input
            type="text"
            name="code"
            placeholder="Course code"
            value={course.code}
            onChange={handleChange}
            className="rounded border border-gray-300 px-4 py-2"
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={course.description}
            onChange={handleChange}
            className="rounded border border-gray-300 px-4 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded bg-blue-600 px-4 py-2 font-bold text-white hover:bg-blue-700 disabled:bg-blue-300"
          >
            {loading ? "Adding..." : "Add Course"}
          </button>
        </form>

        {message && (
          <p className="mb-4 rounded bg-white px-4 py-3 text-sm text-gray-700 shadow">
            {message}
          </p>
        )}

        <div className="overflow-hidden rounded bg-white shadow-md">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-center text-gray-500" colSpan="3">
                    No courses yet
                  </td>
                </tr>
              ) : (
                courses.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="px-4 py-3">{item.name}</td>
                    <td className="px-4 py-3">{item.code}</td>
                    <td className="px-4 py-3">{item.description}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Courses;