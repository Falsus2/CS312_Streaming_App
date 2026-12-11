import Card from 'react-bootstrap/Card';
import { Link } from "react-router-dom";
import { Rating } from 'react-simple-star-rating';
import { useState } from 'react';
import axios from 'axios';

function ReviewCard({ review, showTitle = false, showUser = false, canEdit = false, onUpdate}) {
    const creation_date = new Date(review.created_at).toLocaleDateString();

    const [isEditing, setIsEditing] = useState(false);
    const [editRating, setEditRating] = useState(Number(review.rating));
    const [editReview, setEditReview] = useState(review.review || "");

   async function handleSave(event){
    event.preventDefault();

    try {
      await axios.patch(`/api/reviews/${review.id}`, {
        rating: editRating,
        review: editReview
      });

      await onUpdate?.();  // only call if it exists
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert("Failed to update review!");
    }
   }

   async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await axios.delete(`/api/reviews/${review.id}`);
      await onUpdate?.();     // refreshes profile page and updates review count
    } catch (err) {
      console.error(err);
      alert("Failed to delete review!");
    }
   }
   
    return (
    <Card style={{ width: '18rem' }} className='mediaCard'>
      <Card.Body className='mediaCard'>
        {showTitle && (
          <Card.Title>
            <Link to={`/${review.media_type}/${review.tmdb_id}`}>
              {review.title || "Unknown title"}
            </Link>
          </Card.Title>
        )}
        {showUser && <Card.Subtitle className="mb-2">User: {review.reviewer_id}</Card.Subtitle>}
        
        {canEdit && isEditing ? (
          <form onSubmit={handleSave}>
            <Rating 
            initialValue={Number(review.rating)}
            onClick={(value) => setEditRating(value)}
            allowFraction 
            size={25} 
            />

            <textarea 
              className="form-control mb-2"
              value={editReview}
              onChange={ e => setEditReview(e.target.value)}
            />

            <button type="submit" className="btn btn-success me-2"> 
              Save
            </button>

            <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </form>
        ) : (
          <>
          <Rating 
          className="mb-2" 
          initialValue={Number(review.rating)}
          readonly 
          allowFraction 
          size={20} 
          />
          
          {review.review && 
            (<Card.Text className="mb-2">{review.review}</Card.Text>)
          }
          </>
        )}

        <Card.Text>{creation_date}</Card.Text>
        { canEdit && !isEditing && (
          <>
          <button
            className="btn btn-outline-success me-2"
            onClick={() => {
              setEditRating(Number(review.rating));
              setEditReview(review.review || "");
              setIsEditing(true);
            }}
          > 
            Edit Review
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </Card.Body> 
    </Card>
  );
}

export default ReviewCard; 