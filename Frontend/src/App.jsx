import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './Componants/Landing'
import Login from './Componants/Login';
import SignUp from './Componants/Signup';
import Dashboard from './Componants/Dashboard';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
                <Route path="/dashboard" element={<Dashboard />} />


      </Routes>
    </Router>
  );
};

export default App;
