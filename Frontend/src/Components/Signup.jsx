import { useNavigate } from "react-router-dom";
import Logo from "../../src/assets/Logo.png";
import { Eye, EyeOff } from "lucide-react";
import "react-phone-input-2/lib/style.css";
import React, { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";

const Signup = () => {
  const navigate = useNavigate();
  const [countries, setCountries] = useState([]);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    firstName: "",
    lastName: "",
    mobile: "",
  });
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const passwordRules = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[!@#$%^&*]/.test(formData.password),
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const isFormValid =
    formData.email &&
    formData.password &&
    formData.fullName &&
    formData.firstName &&
    formData.lastName &&
    formData.mobile &&
    Object.values(passwordRules).every(Boolean) &&
    isEmailValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isEmailValid) return setError("Please enter a valid email address");
    if (!Object.values(passwordRules).every(Boolean))
      return setError("Password does not meet all complexity requirements");

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          username: `${formData.firstName.toLowerCase()}.${formData.lastName.toLowerCase()}`,
        }),
      });
      const data = await response.json();
if (!response.ok) throw new Error(data.error || data.message || "Something went wrong");
      navigate("/dashboard", { state: { user: { ...formData } } });
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca2,idd,flags"
        );
        const data = await res.json();
        if (!Array.isArray(data)) return;
        setCountries(data.sort((a, b) => a.name.common.localeCompare(b.name.common)));
      } catch (err) {
        console.error("Failed to fetch countries:", err);
      }
    };
    fetchCountries();
  }, []);

  return (
    <div className="w-screen min-h-screen font-poppins relative flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 -z-10"></div>

      <header className="w-full flex items-center justify-between p-6 md:px-12 fixed top-0 z-30 bg-transparent">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Logo" className="w-10 h-10" />
          <span className="font-bold text-xl text-white">Company</span>
        </div>
        <button
          onClick={() => navigate("/")}
          className="bg-white/30 hover:bg-white/50 text-white font-semibold py-2 px-4 rounded-xl transition"
        >
          Back
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center py-24 px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col gap-6 z-10">
          <div className="flex flex-col gap-2 items-center text-center">
            <h1 className="text-3xl font-bold text-[#0089ED]">Create Account</h1>
            <p className="text-gray-700 text-lg">Fill in your details to sign up</p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {[{ label: "Full Name", name: "fullName" },
              { label: "First Name", name: "firstName" },
              { label: "Last Name", name: "lastName" },
              { label: "Email", name: "email", type: "email" }].map(({ label, name, type }) => (
              <div className="flex flex-col gap-1" key={name}>
                <label htmlFor={name} className="font-medium text-gray-700">{label}</label>
                <input
                  type={type || "text"}
                  id={name}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-[#4285F4] focus:ring-2 focus:ring-blue-300 outline-none transition"
                />
                {name === "email" && formData.email && !isEmailValid && (
                  <p className="text-red-500 text-sm">Please enter a valid email address</p>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-1">
              <label className="font-medium text-gray-700">Mobile</label>
              <PhoneInput
                country="ps"
                value={formData.mobile}
                onChange={(phone, country) => {
                  const dialCode = `+${country.dialCode}`;
                  const localNumber = phone.startsWith(dialCode) ? phone.slice(dialCode.length) : phone;
                  setFormData({ ...formData, mobile: localNumber });
                }}
                inputProps={{
                  name: "mobile",
                  required: true,
                  className: "w-full p-3 pl-16 rounded-xl border border-[#4285F4] focus:ring-2 focus:ring-blue-300 outline-none transition",
                  placeholder: "Mobile number",
                }}
                buttonClass="!h-full !left-0"
                containerClass="w-full"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="font-medium text-gray-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl border border-[#4285F4] focus:ring-2 focus:ring-blue-300 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <ul className="text-sm mt-2">
                <li className={passwordRules.length ? "text-green-600" : "text-red-500"}>• At least 8 characters</li>
                <li className={passwordRules.uppercase ? "text-green-600" : "text-red-500"}>• One uppercase letter</li>
                <li className={passwordRules.lowercase ? "text-green-600" : "text-red-500"}>• One lowercase letter</li>
                <li className={passwordRules.number ? "text-green-600" : "text-red-500"}>• One number</li>
                <li className={passwordRules.special ? "text-green-600" : "text-red-500"}>• One special character (!@#$%^&*)</li>
              </ul>
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={!isFormValid}
              className={`bg-[#0089ED] p-3 mt-2 rounded-xl text-white font-semibold hover:bg-blue-600 transition ${!isFormValid ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              Sign Up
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

export default Signup;
