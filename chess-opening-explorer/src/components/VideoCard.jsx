// define VideoCard
function VideoCard(props) {
  // read the video from props
  const video = props.video;


  return (
    <article className="video-card">

      {/* Open the video on YouTube */}
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
        />

        <h3>{video.title}</h3>
      </a>

      <p>GothamChess</p>

    </article>
  );
}

// make VideoCard available to other files
export default VideoCard;
