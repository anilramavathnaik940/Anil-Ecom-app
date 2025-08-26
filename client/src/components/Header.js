import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Link} from "react-router-dom";


import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {

  return (
    <Navbar expand="lg" className="bg-light p-3">
      <Container fluid>
        <Navbar.Brand href="#home">Ecom_MERN</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto m-2">

            <Link to="/" style={{listStyle:'none', textDecoration:'none', marginRight:'10px'}}>Home</Link> 

              <Link to="/login" style={{listStyle:'none', textDecoration:'none', marginRight:'10px'}}>Login</Link>
              
              <Link to="/signup" style={{listStyle:'none', textDecoration:'none', marginRight:'10px'}}>SignUp</Link>
               
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header


