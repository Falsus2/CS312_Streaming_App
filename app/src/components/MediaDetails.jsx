import { useParams } from "react-router-dom";


function MediaDetails() {
    
    const { mediaType, id } = useParams();
    return (
        <div>
            <h2>Media Details Page</h2>
            <p>Media Type: {mediaType}</p>
            <p>ID: {id}</p>
        </div>
    );
}

export default MediaDetails;