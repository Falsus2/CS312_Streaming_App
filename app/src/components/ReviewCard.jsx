import Card from 'react-bootstrap/Card';
import { Link } from "react-router-dom";
import { Rating } from 'react-simple-star-rating';

function ReviewCard({ review, showTitle = false, showUser = false}) {
    const creation_date = new Date(review.created_at).toLocaleDateString();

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
        <Rating className="mb-2" initialValue={Number(review.rating)} readonly allowFraction size={20} />
        {review.review && (<Card.Text className="mb-2">{review.review}</Card.Text>)}
        <Card.Text>{creation_date}</Card.Text>
      </Card.Body> 
    </Card>
  );
}

export default ReviewCard; 