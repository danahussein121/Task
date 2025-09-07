import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Google from '../../src/assets/google.png';
import Apple from '../../src/assets/apple.png';
import Facebook from '../../src/assets/Facebook.png';
import Logo from '../../src/assets/Logo.png';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
if (!response.ok) throw new Error(data.error || data.message || 'Something went wrong');

      navigate('/dashboard', { state: { user: { email } } });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-screen min-h-screen font-poppins relative flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 -z-10"></div>
      <div className="blob top-[-150px] left-[-100px] -z-10"></div>
      <div className="blob bottom-[-150px] right-[-100px] -z-10"></div>

      <header className="w-full flex items-center justify-between p-6 md:px-12 fixed top-0 z-30 bg-transparent">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Logo" className="w-10 h-10" />
          <span className="font-bold text-xl text-white">Company</span>
        </div>
        <button
          onClick={() => navigate('/')}
          className="bg-white/30 hover:bg-white/50 text-white font-semibold py-2 px-4 rounded-xl transition"
        >
          Back
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center py-24 px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col gap-6 z-10">
          <div className="flex flex-col gap-3 text-center">
            <h1 className="text-3xl font-bold text-[#0089ED]">Welcome</h1>
            <h2 className="text-xl font-medium text-gray-700">Sign in to your account</h2>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-3 p-3 rounded-xl bg-[#E9F1FF] text-[#4285F4] font-semibold hover:bg-[#d0e4ff] transition">
              <img src={Google} alt="Google" className="w-5 h-5" /> Google
            </button>
            <button className="flex items-center justify-center p-3 rounded-xl bg-[#F6F6F6] hover:bg-gray-200 transition">
              <img src={Apple} alt="Apple" className="w-5 h-5" />
            </button>
            <button className="flex items-center justify-center p-3 rounded-xl bg-[#F6F6F6] hover:bg-gray-200 transition">
              <img src={Facebook} alt="Facebook" className="w-5 h-5" />
            </button>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-medium text-gray-700">
                 Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your username or email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-3 rounded-xl border border-[#4285F4] focus:ring-2 focus:ring-blue-300 outline-none transition"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="p-3 rounded-xl border border-[#4285F4] focus:ring-2 focus:ring-blue-300 outline-none transition"
              />
            </div>

           <div className="flex flex-col gap-2">
  <a href="#" className="text-[#4285F4] hover:underline">
    Forgot Password?
  </a>
  <p className="text-gray-700">
    Don't have an account?{" "}
    <span
      onClick={() => navigate("/sign-up")}
      className="text-[#4285F4] font-semibold hover:underline cursor-pointer"
    >
      Sign Up
    </span>
  </p>
</div>

            {error && <p className="text-red-500">{error}</p>}

            <button
              type="submit"
              className="bg-[#0089ED] p-3 mt-2 rounded-xl text-white font-semibold hover:bg-blue-600 transition"
            >
              Sign in
            </button>
          </form>
        </div>
      </main>

      <footer className="w-full py-8 bg-[#002753] text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-24 mt-auto">
        <span>© 2025 Company. All rights reserved.</span>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
};

export default Login;
