import React from "react";
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function SearchBox(props){
    return(<div>
            <Card>
                <Card.Body onClick={props.linkClick}>
                    <h4>{props.title}</h4>
                    <p>{props.dateReleased}</p>
                    <Link to={`/${props.mediaType}/${props.id}`} className="stretched-link"></Link>
                </Card.Body>
            </Card>
           </div>)
}

export default SearchBox;