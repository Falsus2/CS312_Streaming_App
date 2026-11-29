import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import axios from "axios";
import SearchBox from './SearchBox';

function SearchModal(props) {

  const [userInput, setUserInput] = useState("");
  const [movieArray, setMovieArray] = useState([{}]);

  async function handleInputChange (event){
    const newInput = event.target.value;
    setUserInput(newInput)

    try{
      const response = await axios.get("/api/search", {
          params: {
            keyword: newInput
          }
      })
      const result = response.data;
      let tempArray = result;
      console.log(tempArray)
      if(tempArray.length > 4){
        tempArray.length = 4
      }
      setMovieArray(tempArray);
      console.log(movieArray)
    }
    catch (err){
      console.log(err);
    }
  }

  return (
      <Modal data-bs-theme="dark" show={props.modalState}>
        <Modal.Header>
          <h3>Search:</h3> <t/>
          <input type="text" value={userInput} onChange={handleInputChange}></input>
        </Modal.Header>
        <Modal.Body>
            {movieArray.map((movie)=>{
                {if(movie.media_type === "movie"){
                    return(<SearchBox title={movie.title} dateReleased={movie.first_air_date} mediaType={movie.media_type} id={movie.id} linkClick={props.modalClose}/>)
                }else{
                    return(<SearchBox title={movie.name} dateReleased={movie.first_air_date} mediaType={movie.media_type} id={movie.id} linkClick={props.modalClose}/>)
                }}
            })}
        </Modal.Body>
        <Modal.Footer>
          <Button id="closeButton"variant="secondary" onClick={props.modalClose}> Close
          </Button>
        </Modal.Footer>
      </Modal>
  );
}

export default SearchModal;