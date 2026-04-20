import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Register from './Components/Register';
import Login from './Components/Login';
import Dashboard from './Components/Dashboard';
import ProtectedRoute from './Components/ProtectedRoute';
import CreateJob from './Components/CreateJob';
import JobsPage from './Components/JobsPage';
import Profile from './Components/Profile';
import Company from './Components/Company';
import JobEdit from './Components/JobEdit';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/createJob' element={<CreateJob />} />
        <Route path='/jobs' element={<JobsPage />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/company' element={<Company />} />
        <Route path='/job-edit' element={<JobEdit />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;