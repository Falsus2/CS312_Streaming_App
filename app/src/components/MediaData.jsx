import { useState, useEffect } from "react";
import axios from "axios";
import MediaList from "./MediaList";

function MediaData({title, endpoint, mediaType, sortVar}) {
    const [mediaItems, setMediaItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSorted, setIsSorted] = useState(false);

    useEffect(() => {
        const fetchMediaData = async () => {
            setLoading(true);
            setError(null);
            try{
                setIsSorted(false);
                const response = await axios.get(endpoint);
                setMediaItems(response.data.results);
            } catch (err) {
                console.error(err);
                setError("Failed to load media!");
            } finally {
                setLoading(false);
            }
        };

        fetchMediaData()
    }, [endpoint, sortVar]);
    
    
    //useEffect for sorting the items if the sortVar props has a value passed through
    useEffect(() =>{
        const checkSort = () =>{
            if((isSorted === false) && (sortVar !== undefined) && (mediaItems.length !== 0)){
                let tempSortedArray = mediaItems;
                console.log("Before sort");
                console.log(tempSortedArray);
                if(tempSortedArray.length !== 0){
                    switch (sortVar){
                        case "A-Z":
                            tempSortedArray.sort((a, b) => {
                                let titleA = "";
                                let titleB = "";
                                if (a.title === undefined){
                                    titleA = (a.name.toUpperCase());
                                    titleB = (b.name.toUpperCase());
                                } else {
                                    titleA = (a.title.toUpperCase());
                                    titleB = (b.title.toUpperCase());
                                }
                                
                                if (titleA < titleB) {
                                    return -1;
                                }
                                if (titleA > titleB) {
                                    return 1;
                                }
                                return 0;
                            });
                            console.log(tempSortedArray)
                            break;
                        case "Z-A":
                            tempSortedArray.sort((a, b) => {
                                let titleA = "";
                                let titleB = "";
                                if (a.title === undefined){
                                    titleA = (a.name.toUpperCase());
                                    titleB = (b.name.toUpperCase());
                                } else {
                                    titleA = (a.title.toUpperCase());
                                    titleB = (b.title.toUpperCase());
                                }
                                if (titleA > titleB) {
                                    return -1;
                                }
                                if (titleA < titleB) {
                                    return 1;
                                }
                                return 0;
                            });
                            break;
                        case "Drama":
                            tempSortedArray = tempSortedArray.filter(function (item){ 
                                    console.log(item.genre_ids);
                                    let returnVar = false
                                    item.genre_ids.forEach(element => {
                                        if(element === 18){
                                            returnVar = true;
                                        }
                                    });
                                    return returnVar;
                                }   
                            );
                            break;
                        case "Action":
                            tempSortedArray = tempSortedArray.filter(function (item){
                                let returnVar = false; 
                                item.genre_ids.forEach(element => {
                                    if((element === 28) || (element === 10759)){
                                        returnVar = true;
                                    }
                                });                                                              
                                return returnVar;
                            });
                            break;
                        case "Animation":
                            tempSortedArray = tempSortedArray.filter(function (item){
                                let returnVar = false; 
                                item.genre_ids.forEach(element => {
                                    if(element === 16){
                                        returnVar = true;
                                    }
                                });                                                              
                                return returnVar;
                            });
                            break;
                        case "Comedy":
                            tempSortedArray = tempSortedArray.filter(function (item){
                                let returnVar = false; 
                                item.genre_ids.forEach(element => {
                                    if(element === 35){
                                        returnVar = true;
                                    }
                                });                                                              
                                return returnVar;
                            });
                            break;
                        default:
                            break;
                    }
                }
                console.log(sortVar);
                console.log("After sort");
                console.log(tempSortedArray);
                setIsSorted(true);
                setMediaItems(tempSortedArray);
            }
        }
        
        checkSort();
    }, [mediaItems]);

    function filterByGenre(array, genreID){

    }
    
    return(
        <section>
            <h2>{title}</h2>
            
            {loading ? (
                <p>Loading media....</p>
            ) : error ? (
                <p>{error}</p>
            ) : mediaItems.length === 0 ? (
                <p>Media not found :/</p>
            ) : (
                <MediaList mediaItems={mediaItems} mediaType={mediaType}/>
            )}
        </section>
    );
}

export default MediaData;