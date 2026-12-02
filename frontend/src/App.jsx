import { Routes, Route, Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          LMS Platform
        </h1>

        <p className="mt-3 text-gray-500">
          Learning Management System
        </p>

        <Link
          to="/login"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Login
        </Link>
      </div>
    </div>
  )
}

function Login() {
  return <h1 className="p-10 text-2xl">Login Page</h1>
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App