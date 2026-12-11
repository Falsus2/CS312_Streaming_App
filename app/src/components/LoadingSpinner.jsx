import Spinner from 'react-bootstrap/Spinner';

function LoadingSpinner() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
        <h3>Loading...</h3>
        <Spinner animation="border" role="status">
        <span className="visually-hidden">Loading...</span>
        </Spinner>
    </div>
  );
}

export default LoadingSpinner;