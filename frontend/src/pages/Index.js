import { Link } from "react-router-dom";

function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* HEADER */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Student Management System
        </h1>

        <div className="space-x-3">
          <Link
            to="/login"
            className="bg-white text-blue-600 px-4 py-2 rounded"
          >
            Sign In
          </Link>

          <Link
            to="/"
            className="bg-blue-800 px-4 py-2 rounded"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex flex-col items-center justify-center text-center p-10">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to Smart Student Management System
        </h2>

        <p className="text-gray-600 max-w-2xl mb-6">
          This system allows administrators to manage student records easily,
          including adding, updating, deleting, and searching students in a secure
          and modern web application built with React, Node.js, and MySQL.
        </p>

        <Link
          to="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded text-lg"
        >
          Get Started
        </Link>
      </main>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 p-10 bg-white">
        <div className="p-6 shadow rounded">
          <h3 className="font-bold text-xl mb-2">Secure Login</h3>
          <p>JWT authentication protects your system.</p>
        </div>

        <div className="p-6 shadow rounded">
          <h3 className="font-bold text-xl mb-2">Student CRUD</h3>
          <p>Add, edit, delete, and manage students easily.</p>
        </div>

        <div className="p-6 shadow rounded">
          <h3 className="font-bold text-xl mb-2">Fast Search</h3>
          <p>Quickly find student records in real time.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white text-center p-4">
        © 2026 Student Management System | All Rights Reserved
      </footer>

    </div>
  );
}

export default Index;