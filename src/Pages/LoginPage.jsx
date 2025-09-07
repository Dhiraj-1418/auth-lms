// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   const [cred, setCred] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     const storedUser = JSON.parse(localStorage.getItem("user"));

//     if (
//       storedUser &&
//       storedUser.email === email &&
//       storedUser.password === password
//     ) {
//       localStorage.setItem("isAuthenticated", "true");
//       navigate("/dashboard"); // redirect later to your library dashboard
//     } else {
//       alert("Invalid credentials!");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <form className="space-y-6" onSubmit={handleLogin}>
//         {/* Email */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">
//             Email Address
//           </label>
//           <input
//             type="email"
//             value={email}
//             placeholder="eve.holt@reqres.in"
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         {/* Password */}
//         <div>
//           <label className="block text-gray-700 font-medium mb-2">
//             Password
//           </label>
//           <input
//             type="password"
//             value={password}
//             placeholder="Password"
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         {/* Remember Me */}
//         <div className="flex items-start">
//           <input
//             type="checkbox"
//             id="rememberMe"
//             className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             // onChange={(e) => setChecked(e.target.checked)}
//             required
//           />
//           <label htmlFor="rememberMe" className="ml-2 text-sm text-gray-600">
//             I certify that I have read and accept the{" "}
//             <a href="#" className="text-blue-600 hover:underline">
//               Terms of Use
//             </a>{" "}
//             and{" "}
//             <a href="#" className="text-blue-600 hover:underline">
//               Privacy Statement
//             </a>
//             , and I have read and understand the Rate Description and Rate Rules
//             for my reservation.
//           </label>
//         </div>



//         {/* Button */}
//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
//         >
//           Login
//         </button>

//         <p className="text-sm text-center mt-4">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-blue-500 font-semibold">
//             Sign Up
//           </Link>
//         </p>
//       </form>

     
//     </div>
//   );
// }

// export default LoginPage;

import LoginForm from "../components/LoginForm";

function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side - Decorative with Full-Cover Image */}
        <div className="w-full lg:w-1/2 bg-gradient-to-br p-8 flex items-center justify-center relative">
          <img
            src="/login.jpg"
            alt="Library Management System"
            className="w-full h-full object-cover rounded-lg animate-fade-in absolute inset-0"
            onError={(e) => {
              console.error("Image failed to load:", e.target.src);
              e.target.src = "https://via.placeholder.com/500?text=LMS+Image"; // Fallback image
            }}
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-10 flex items-center justify-center bg-gray-50">
          <div className="w-full max-w-md">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 text-center animate-fade-in">
              Login
            </h1>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;