import MediaCard from "./MediaCard";

function MediaList({ mediaItems, mediaType }) {
    return (
        <div className="media-list d-flex flex-wrap">
            {mediaItems.map((item) => (
                <article key={item.id}>
                    <MediaCard media={item} mediaType={mediaType}/>
                </article>
            ))}
        </div>
    );
}

export default MediaList;