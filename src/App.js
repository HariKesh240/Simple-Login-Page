// import logo from './logo.svg';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Protected from './components/Protected';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element ={<Login/>} />
        <Route path='/dashboard' element={
          <Protected>
          <Dashboard/>
          </Protected>
          }/>
      </Routes>
    </div>
  );
}

export default App;
