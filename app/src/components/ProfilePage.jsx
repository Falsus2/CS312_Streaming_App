import { useState, useEffect } from "react";
import axios from "axios";
import ReviewCard from "./ReviewCard";

function ProfilePage(){

  const [loading, setLoading] = useState(true);
  const [currBio, setCurrBio] = useState({});
  const [userReviews, setUserReviews] = useState([]);
  const [isEditing, setIsEditing] = useState(false);  // Edit form
  const [editBio, setEditBio] = useState({
    name: "",
    fav_movie: "",
    fav_genre: ""
  });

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
  
  function handleEdit() {
    setEditBio({
      name: currBio.name || "",
      fav_movie: currBio.fav_movie || "",
      fav_genre: currBio.fav_genre || ""
    });

    setIsEditing(true);
  }

  async function handleSave(event) {
    event.preventDefault();

    try {
      
      await axios.patch("/api/bio", editBio);
      await getBio();
      setIsEditing(false);

    } catch (err) {
      console.error(err);
      alert("Failed to update Profile!")
    }
  }

  return (
    <div className="profile-page">
      <h1 className="profile-heading">My Profile</h1>
      <div className="profile-info">
      {isEditing ? (
        <form onSubmit={handleSave}>
          <label>Name:</label>
          <input
            className="form-control"
            value={editBio.name}
            onChange={e => setEditBio({
              ...editBio, name: e.target.value
            })}
            required
          />

          <label>Favorite Movie:</label>
          <input
            className="form-control"
            value={editBio.fav_movie}
            onChange={e => setEditBio({
              ...editBio, fav_movie: e.target.value
            })}
          />

          <label>Favorite Genre:</label>
          <input
            className="form-control"
            value={editBio.fav_genre}
            onChange={e => setEditBio({
              ...editBio, fav_genre: e.target.value
            })}
          />

          <button type="submit" className="btn btn-success">
            Save
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div>
          <div className="profile-header">
            <h1>{currBio.name}</h1>
            <button className="btn btn-outline-success" onClick={handleEdit}> Edit Profile </button>
          </div>
        
          <div className="profile-details">
            <div>
              <h6>Favorite Movie</h6>
              <p>{currBio.fav_movie || "None"}</p>
            </div>

            <div>
              <h6>Favorite Genre</h6>
              <p>{currBio.fav_genre || "None"}</p>
            </div>

            <div>
              <h6>Total Reviews</h6>
              <p>{userReviews.length}</p>
            </div>

          </div>
        </div>
      )}
      </div>
   

      <section className="profile-reviews">
        <h3>My Reviews</h3>
        <div className="media-list d-flex flex-wrap">
          {userReviews.map((review) => (
            <article key={review.id}>
              <ReviewCard
               review={review} 
               showTitle
               canEdit
               onUpdate={getBio} 
              />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;