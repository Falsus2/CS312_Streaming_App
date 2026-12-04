import { useParams } from "react-router-dom";
import React, { useState } from 'react'
import { Rating } from "react-simple-star-rating";
import axios from "axios";
import ErrorPopup from "./ErrorPopup";

function ReviewModal() {
  const { mediaType, id } = useParams();
  const [show, setShow] = useState(false);
  const [rating, setRating] = useState(0);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const review = e.target.review.value;

    try {
      await axios.post("/api/reviews", {
        tmdb_id: id,
        media_type: mediaType,
        rating: rating,
        review: review
      });
      setShow(false);
      setRating(0);
    } catch(err) {
      setError(err.response?.data.error || "An error occured.");
    }
  }

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={() => setShow(true)}>
        Write a review
      </button>

      {show && (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">Write a review</h5>
              </div>
              <div className="modal-body">
                {error && (
                  <ErrorPopup error={error} close={() => setError("")}/>
                )}
                <div className="d-flex justify-content-center mb-2">
                  <Rating
                  onClick={(value) => setRating(value)}
                  initialValue={rating}
                  allowFraction
                  size={32}
                  SVGstrokeColor="#f5b301"
                  fillColor="#f5b301"
                  />
                </div>
                <div className="form-group text-center">
                  <label htmlFor="review">Thoughts?</label>
                  <textarea className="form-control" id="review" rows="3" required></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">Submit</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShow(false)}>Close</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>  
  )
}

export default ReviewModal