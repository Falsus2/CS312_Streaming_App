import {useState, useEffect} from "react";
import axios from "axios";
import ReviewCard from "./ReviewCard";

function ProfilePage(){

  const [loading, setLoading] = useState(true);
  const [currBio, setCurrBio] = useState([]);
  const [userReviews, setUserReviews] = useState([]);

  async function getBio() {
    try {
      const response = await axios.get("/api/bio");
      setCurrBio(response.data.bio);
      setUserReviews(response.data.reviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBio();
  }, []);

  if (loading) {
    return <p>Loading profile...</p>
  } 
    
  return (
    <div>
      <h1>Name: {currBio.name}</h1>
      <p>Favorite Movie: {currBio.fav_movie || "None"}</p>
      <p>Favorite Genre: {currBio.fav_genre || "None"}</p>
      <p>Reviews: {userReviews.length}</p>
      <section>
        <h3>Reviews</h3>
        <div className="media-list d-flex flex-wrap">
          {userReviews.map((review) => (
            <article key={review.id}>
              <ReviewCard review={review} showTitle />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;