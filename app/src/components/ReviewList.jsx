import { useParams } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import axios from "axios";
import ReviewCard from "./ReviewCard";

function ReviewList() {
  const { mediaType, id } = useParams();
  const [reviews, setReviews] = useState([]);

  async function getData() {
    try {
      const response = await axios.get(`/api/reviews/${mediaType}/${id}`, {
        tmdbId: id,
        mediaType: mediaType
      });
      console.log(response.data);
      setReviews(response.data);
    } catch(err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getData();
  }, [mediaType, id]);

  return (
    <div className="media-list d-flex flex-wrap">
      {reviews.map((review) => (
        <article key={review.id}>
          <ReviewCard review={review}/>
        </article>
      ))}
    </div>
  )
}

export default ReviewList