import { Container, Row, Col, Stack, Image, Nav, NavLink, Button } from "react-bootstrap"

function Sidebar(props){

    return (
        <div className="col-auto bg-dark sideBarDiv">
            <h2>Filters</h2>
            <Button variant="outline-success" onClick={props.defaultSort}>Default</Button><br /><br /><br />
            <h3>Genres</h3>
            <Button variant="outline-success" onClick={props.sortAnimation}>Animation</Button><br /><br />
            <Button variant="outline-success" onClick={props.sortAction}>Action</Button><br /><br />
            <Button variant="outline-success" onClick={props.sortDrama}>Drama</Button><br /><br />
            <Button variant="outline-success" onClick={props.sortComedy}>Comedy</Button><br /><br />
            <Button variant="outline-success" onClick={props.sortAZ}>A-Z</Button>
            <Button variant="outline-success" onClick={props.sortZA}>Z-A</Button>
            
        </div>
  )
}

export default Sidebar;