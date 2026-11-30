import React, {useEffect, useState} from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles.css'
import Login from "./Login";
import Signup from "./Signup";
import TestFormReview from "./TestFormReview";
import MediaData from "./MediaData";
import NavigationBar from "./NavigationBar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import SearchMediaData from "./SearchMediaData";
import LoadingSpinner from "./LoadingSpinner";
import MediaDetails from "./MediaDetails"; 

function App() {

  const [auth, setAuth] = useState({});
  const [loading, setLoading] = useState(true);
  
  async function checkSession() {
    try {
      const response = await axios.get("/session");
      setAuth(response.data.isAuthenticated);
    } catch (err) {
      console.log(err);
      setAuth(false);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, [])

  const [movieSearch, setMovieSearch] = useState();
  const [isRenderSearch, setIsRenderSearch] = useState(false);
  const [movieArray, setMovieArray] = useState([{}]);

  async function handleSearchClick (event) {
    event.preventDefault();

    setMovieSearch(event.target.searchInput.value);
    try{
      const response = await axios.get("/api/search", {
          params: {
            keyword: movieSearch
          }
      })
      const result = response.data;
      setMovieArray(result);
      setIsRenderSearch(true);
    }
    catch (err){
      console.log(err);
    }
  }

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
      <Sidebar />
      <div className = "d-flex flex-column min-vh-100 main">
        <main className = "flex-shrink-0">
          <NavigationBar searchClick={handleSearchClick} removeSearch={() => {setIsRenderSearch(false)}}/>
          
          <Routes>
            <Route path="/" element={
          
              <div className="d-flex">
                {(isRenderSearch) ?
                  (<SearchMediaData
                  title="Search Results"
                  movieArray={movieArray}
                  />) : (null)
                }
                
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