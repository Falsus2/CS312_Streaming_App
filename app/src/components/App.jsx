import React, {useEffect, useState} from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles.css'
import Login from "./Login";
import Signup from "./Signup";
import MediaData from "./MediaData";
import NavigationBar from "./NavigationBar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import LoadingSpinner from "./LoadingSpinner";
import MediaDetails from "./MediaDetails"; 
import SearchModal from "./SearchModal";
import ProfilePage from "./ProfilePage";

function App() {

  const [auth, setAuth] = useState({});
  const [loading, setLoading] = useState(true);
  const [sortVar, setSortVar] = useState()
  
  async function checkSession() {
    try {
      const response = await axios.get("/api/session");
      setAuth(response.data.isAuthenticated);
    } catch (err) {
      console.error(err);
      setAuth(false);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, [])

  const [searchModal, setSearchModal] = useState(false);

  function handleModalOpen(event) {
    event.preventDefault();
    setSearchModal(true);
  }

  function handleModalClose() {
    setSearchModal(false);
  }

  //Sort functions
  function sortAZ(){
    setSortVar("A-Z");
  }

  function sortZA(){
    setSortVar("Z-A");
  }

  function defaultSort(){
    setSortVar();
  }
  
  function sortDrama(){
    setSortVar("Drama");
  }

  function sortAction(){
    setSortVar("Action");
  }

  function sortAnimation(){
    setSortVar("Animation");
  }

  function sortComedy(){
    setSortVar("Comedy");
  }
  /////////////////////////
  if (loading) {
    return <LoadingSpinner />
  }

  if (!auth) {
    return (
      <Routes>
        <Route path="/login" element={<Login startSession={checkSession} />} />
        <Route path="/signup" element={<Signup startSession={checkSession} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="d-flex">
      <Sidebar sortAZ={sortAZ} sortZA={sortZA} 
        defaultSort={defaultSort} sortDrama={sortDrama} sortAction={sortAction} 
        sortAnimation={sortAnimation} sortComedy={sortComedy}/>
      <div className = "d-flex flex-column min-vh-100 main">
        <main className = "flex-shrink-0">
          <NavigationBar searchClick={handleModalOpen} />
          
          <SearchModal modalState={searchModal} modalClose={handleModalClose} />

          <Routes>
            <Route path="/" element={
          
              <div className="d-flex">
                <MediaData
                  title="Popular Movies" 
                  endpoint="/api/movies/popular"
                  mediaType="movie"
                  sortVar = {sortVar}
                />
                
                <MediaData
                  title="Popular TV" 
                  endpoint="/api/tv/popular"
                  mediaType="tv"
                  sortVar = {sortVar}
                />
                <MediaData
                  title="Trending Movies"
                  endpoint="/api/movies/trending"
                  mediaType="movie"
                  sortVar = {sortVar}
                />

                <MediaData 
                  title="Trending TV"
                  endpoint="/api/tv/trending"
                  mediaType="tv"
                  sortVar = {sortVar}
                />
              </div>
            } />
              <Route path="/:mediaType/:id" element={<MediaDetails />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </main>
        
        <Footer />
        
      </div>
    </div>
  )
}

export default App;