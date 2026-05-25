import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const emptyStudent = {
  name: "",
  email: "",
  phone: "",
  course: "",
};

function Students() {
  const [student, setStudent] = useState(emptyStudent);
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  // ================= LOAD STUDENTS =================
  const loadStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/students");
      setStudents(res.data);
    } catch (error) {
      setMessage("Could not load students");
      console.log(error);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ADD / UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (editId) {
        // UPDATE STUDENT
        const res = await axios.put(
          `http://localhost:5000/students/${editId}`,
          student
        );

        setMessage(res.data.message);

        // reset edit mode
        setEditId(null);
      } else {
        // ADD STUDENT
        const res = await axios.post(
          "http://localhost:5000/students",
          student
        );

        setMessage(res.data.message);
      }

      setStudent(emptyStudent);
      loadStudents();

    } catch (error) {
      console.log(error);
      setMessage(
        error.response?.data?.message || "Error saving student"
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= EDIT =================
  const handleEdit = (item) => {
    setStudent({
      name: item.name,
      email: item.email,
      phone: item.phone,
      course: item.course,
    });

    setEditId(item._id);

    // move to top form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/students/${id}`
      );

      setMessage(res.data.message);
      loadStudents();

    } catch (error) {
      console.log(error);
      setMessage("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Students</h1>

          <div className="flex gap-2">
            <Link
              to="/dashboard"
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Dashboard
            </Link>

            <button
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
              className="rounded bg-gray-800 px-4 py-2 text-white"
            >
              Logout
            </button>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mb-6 grid gap-3 rounded bg-white p-5 shadow md:grid-cols-5"
        >
          <input
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Name"
            className="border p-2"
          />

          <input
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2"
          />

          <input
            name="phone"
            value={student.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="border p-2"
          />

          <input
            name="course"
            value={student.course}
            onChange={handleChange}
            placeholder="Course"
            className="border p-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading
              ? "Saving..."
              : editId
              ? "Update Student"
              : "Add Student"}
          </button>
        </form>

        {/* MESSAGE */}
        {message && (
          <p className="mb-4 bg-white p-3 shadow">{message}</p>
        )}

        {/* TABLE */}
        <table className="w-full bg-white shadow">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((item) => (
              <tr key={item._id} className="border-t">
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.course}</td>

                {/* ACTIONS */}
                <td>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-500 px-3 py-1 text-white"
                    >
                      Update
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 px-3 py-1 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Students;