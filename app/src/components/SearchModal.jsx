import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function SearchModal(props) {

  function handleHide(){document.getElementById("closeButton")}

  return (

      <Modal show={props.modalState} onHide={handleHide()}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>
          <Button id="closeButton"variant="secondary" onClick={props.modalClose}>
            Close
          </Button>
          <Button variant="primary" onClick={props.modalClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
  );
}

export default SearchModal;