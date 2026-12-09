import { Container, Row, Col, Stack, Image, Nav, NavLink, Button } from "react-bootstrap"

function Sidebar(props){

    return (
        <div className="col-auto bg-dark sideBarDiv">
            <h2>Filters</h2>
            <h3>Genres</h3>
            <ul>
                <li>Western</li>
                <li>Action</li>
                <li>Comedy</li>
                <li>Romance</li>
                <li>Mystery</li>
            </ul>
            <h3>Actors</h3>
            <ul>
                <li>Scarlett Johansen</li>
                <li>Tom Holland</li>
                <li>Dwayne Johnson</li>
                <li>Jenna Ortega</li>
            </ul> <br />
            <Button variant="outline-success" onClick={props.sortAZ}>A-Z</Button>
            <Button variant="outline-success" onClick={props.sortZA}>Z-A</Button><br /><br />
            <Button variant="outline-success" onClick={props.defaultSort}>Default</Button>
        </div>
  )
}

export default Sidebar;