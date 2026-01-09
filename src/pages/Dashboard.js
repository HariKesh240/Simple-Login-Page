import React, { useContext } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {

    const {user, logout} = useContext(AuthContext);

    const navigator = useNavigate();
    
    const handleLogout = ()=>
    {
      logout();
      navigator('/')
      
    }
  return (
    <div>
        {/* Navigation Bar */}
        <Navbar bg="dark" data-bs-theme="dark">
        <Container fluid>
          <Navbar.Brand>Welcome</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav><Button variant='primary' onClick={()=>handleLogout()}>Logout</Button></Nav>
          </Nav>
        </Container>
      </Navbar>

      {/* Content */}

      <h2 className='mt-5'>Welcome back, {user?.uname}</h2>

    </div>
  )
}

export default Dashboard