import React, {useEffect, useState} from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import TestFormSignIn from "./TestFormSignin";
import TestFormSignup from "./TestFormSignup";
import MediaData from "./MediaData";
import NavigationBar from "./NavigationBar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import SearchMediaData from "./SearchMediaData";
import LoadingSpinner from "./LoadingSpinner";
import MediaDetails from "./MediaDetails"; 
import SearchModal from "./SearchModal";

function App() {

  const [auth, setAuth] = useState({});
  
  async function checkSession() {
    try {
      const response = await axios.get("/session");
      setAuth(response.data);
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    checkSession();
  }, [])

  const [searchModal, setSearchModal] = useState(false);

  function handleModalOpen(e){
    e.preventDefault();
    setSearchModal(true)
  }
  function handleModalClose(e){
    e.preventDefault();
    setSearchModal(false)
  }

  return (
    <div className="d-flex">
      <Sidebar />
      <div className = "d-flex flex-column min-vh-100 main">
        <main className = "flex-shrink-0">
          {/* <TestFormSignIn startSession={checkSession}/>
          <TestFormSignup startSession={checkSession}/> */}
          <NavigationBar searchClick={handleModalOpen} />
          
          <SearchModal modalState={searchModal} modalClose={handleModalClose} />

          <Routes>
            <Route path="/" element={
          
              <div className="d-flex">
                <MediaData
                  title="Popular Movies" 
                  endpoint="/api/movies/popular"
                  mediaType="movie"
                />
                
                <MediaData
                  title="Popular TV" 
                  endpoint="/api/tv/popular"
                  mediaType="tv"
                />
                <MediaData
                  title="Trending Movies"
                  endpoint="/api/movies/trending"
                  mediaType="movie"
                />

                <MediaData 
                  title="Trending TV"
                  endpoint="/api/tv/trending"
                  mediaType="tv"
                />
              </div>
            } />
              <Route path="/:mediaType/:id" element={<MediaDetails />} />
            </Routes>
        </main>
        
        <Footer />
        
      </div>
    </div>
  )
}

export default App;