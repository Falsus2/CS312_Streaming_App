import {useState, useEffect} from "react";
import axios from "axios";

function ProfilePage(){

    const [currUser, setCurrUser] = useState("");
    const [currBio, setCurrBio] = useState("");
    const [userReviews, setUserReviews] = useState("");

    useEffect(() => {
        const fetchCurrUser = async () => {

            //setError(null);

            try {
                let response = await axios.get("/api/session")
                setCurrUser(response.user);
                console.log(currUser)
                response = await axios.get("/api/bio");
                setCurrBio(response);
                console.log(currBio)
                response = await axios.get("/api/bio/reviews");
                setUserReviews(response);
                console.log(userReviews)
            } catch (error) {
                console.error(error);
                //setError("Failed to fetch profile details!")
            } finally {
                //setLoading(false);
            }
        };

        fetchCurrUser()
    }, []);
    
    return (
        <div>
            <h1>{currUser}</h1>
            <p>{currBio}</p>
        </div>
    );
}

export default ProfilePage;