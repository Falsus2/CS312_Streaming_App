import React from 'react'

function ErrorPopup(props) {
  return (
    <div className="text-center alert alert-danger alert-dismissible fade show p-1 mb-1" role="alert">
      {props.error}
      <button type="button" className="btn-close p-2" data-bs-dismiss="alert" aria-label="Close" onClick={() => props.close()}></button>
    </div>
  )
}

export default ErrorPopup