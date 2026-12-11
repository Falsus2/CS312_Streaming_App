import MediaList from "./MediaList";

function SearchMediaData({title, movieArray}) {
    console.log(movieArray);
    if (movieArray.length != 0) {
        return (
            <section>
                <h2>{title}</h2>
                <MediaList mediaItems={movieArray} />
            </section>
        );
    } else {
        return (
            <h2>No search results, sorry!</h2>
        )
    }
}

export default SearchMediaData;