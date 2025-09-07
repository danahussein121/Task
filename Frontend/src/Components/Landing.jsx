import Logo from '../assets/Logo.png';
import Hero from '../assets/hero.png';

const Landing = () => {
  return (
    <div className="w-screen min-h-screen font-poppins relative overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 animate-gradient-bg -z-20"></div>
      <div className="blob top-[-150px] left-[-100px] -z-10"></div>
      <div className="blob bottom-[-150px] right-[-100px] -z-10"></div>

      <header className="w-full flex items-center justify-between p-6 md:px-12 bg-white/20 backdrop-blur-md fixed top-0 z-30">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Logo" className="w-10 h-10" />
          <span className="font-bold text-xl text-white">Company</span>
        </div>
        <nav className="flex gap-6 text-white font-medium">
          <a href="/" className="hover:text-gray-200 transition">Home</a>
          <a href="#about" className="hover:text-gray-200 transition">About</a>
          <a href="#features" className="hover:text-gray-200 transition">Features</a>
          <a href="/login" className="hover:text-gray-200 transition">Login</a>
        </nav>
      </header>

      <section id="home" className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 pt-28">
        <div className="md:w-1/2 flex flex-col gap-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white">Welcome to Company</h1>
          <p className="text-white text-lg md:text-xl">
            Modern software solutions for your business. Manage, track, and grow efficiently.
          </p>
          <div className="flex gap-4">
            <a href="/login" className="bg-[#0089ED] hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition">Sign In</a>
            <a href="/sign-up" className="bg-white/30 hover:bg-white/50 text-white font-semibold py-3 px-6 rounded-xl transition">Sign Up</a>
          </div>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img src={Hero} alt="hero" className="w-full max-w-md" />
        </div>
      </section>

      <section id="about" className="w-full py-20 px-6 md:px-20 bg-white/10 backdrop-blur-md">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-6">
          <h2 className="text-4xl font-bold text-white">About Company</h2>
          <p className="text-white text-lg md:text-xl">
            Company provides businesses with innovative tools to manage operations, track performance, and grow efficiently.
          </p>
        </div>
      </section>

      <section id="features" className="w-full py-20 px-6 md:px-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center text-white">
          <div className="p-6 bg-white/20 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-2">Feature 1</h3>
            <p>Track your business operations efficiently with ease and control.</p>
          </div>
          <div className="p-6 bg-white/20 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-2">Feature 2</h3>
            <p>Manage teams and workflows seamlessly with modern tools.</p>
          </div>
          <div className="p-6 bg-white/20 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-2">Feature 3</h3>
            <p>Analytics and reporting to make data-driven decisions faster.</p>
          </div>
        </div>
      </section>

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

export default Landing;
