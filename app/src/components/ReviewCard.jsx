import Card from 'react-bootstrap/Card';

function ReviewCard({ review }) {
    const creation_date = new Date(review.created_at).toLocaleDateString();

   return (
    <Card style={{ width: '18rem' }} className='mediaCard'>
      <Card.Body className='mediaCard'>
        <Card.Title>User: {review.reviewer_id}</Card.Title>
        <Card.Text>
          Rating: {review.rating}
        </Card.Text>
        <Card.Text>
          Review: {review.review}
        </Card.Text>
        <Card.Text>
          {creation_date}
        </Card.Text>
      </Card.Body> 
    </Card>
  );
}

export default ReviewCard; 