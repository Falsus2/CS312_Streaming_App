import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import ReviewList from "./ReviewList";
import ReviewModal from "./ReviewModal";

function MediaDetails() {
    
    const { mediaType, id } = useParams();
    const [media, setMedia] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMediaDetails = async () => {

            setLoading(true);
            setError(null);

            try {
                const response = await axios.get(`/api/details/${mediaType}/${id}`)
                setMedia(response.data);
            } catch (error) {
                console.error(error);
                setError("Failed to fetch media details!")
            } finally {
                setLoading(false);
            }
        };

        fetchMediaDetails()
    }, [mediaType, id]);

    if (loading) {
        return <p>Loading media details...</p>
    } 
    if (error) {
        return <p>{error}</p>
    }
    if(!media) {
        return <p>Media not Found :/</p>
    }

    const title = media.title || media.name;
    const releaseDate = (media.release_date || media.first_air_date) || "N/A";
    const rating = media.vote_average;
    const posterURL = `https://image.tmdb.org/t/p/w500${media.poster_path}`;
    const genres = media.genres?.map(genre => genre.name).join(", ");
    const hours = Math.floor(media.runtime / 60) || "N/A";
    const minutes = media.runtime % 60 || "N/A";
    const cast = media.credits?.cast?.slice(0, 8) || [];
    const directors = media.credits?.crew?.filter(      // MOVIE Creators
        person => person.job === "Director"
    ) || [];
    const creators = media.created_by || [];  // TV Creators
    
    return (
        <div>
            <h2>{title}</h2>
            <p>{releaseDate}</p>
            <p>Genres: {genres || "N/A"}</p>
            {mediaType === "movie" ? (
                <p>Runtime: {hours}h {minutes}m </p>
            ) : (
                <p>Seasons: {media.number_of_seasons}</p>
            )}
            {media.poster_path && (
                <img src={posterURL} alt={title} />
            )}
            <p>{media.overview}</p>
            <p>Rating: {rating.toFixed(1)}</p>
            
            {mediaType === "movie" ? (
                <p>Director: {directors.map(director => director.name).join(", ") || "N/A"}</p>
            ) : (
                <p>Creators: {creators.map(creator => creator.name).join(", ") || "N/A"}</p>
            )}

            Reviews:
            <ReviewList />
            <ReviewModal />

            <h3> Top Cast </h3>
            {cast.map((actor) => (
                <div key={actor.id}>
                    {actor.profile_path && (
                    <img src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`} alt={title} />
                    )}
                    <p><strong>{actor.name}</strong></p>
                    <p>{actor.character}</p>
                </div>
                 
            ))}
            
        </div>
    );
}

export default MediaDetails;