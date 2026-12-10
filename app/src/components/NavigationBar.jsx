import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function NavigationBar(props){
    
    const navigate = useNavigate();

    function handleProfile(){
        navigate("/profile")
    }

    return(
        <Navbar expand="lg" className="bg-body-tertiary" bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/">Flix</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <Nav.Link as={Link} to="/">Home</Nav.Link>
                    <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                    <Form className="d-flex" onSubmit={props.searchClick}>
                        <Button variant="outline-success" type="Submit">Search</Button>
                    </Form>
                </Nav>
                
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavigationBar;