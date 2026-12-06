// bring in VideoCard
import VideoCard from './VideoCard';


// define VideoList
function VideoList(props) {
  // use a different layout on the Videos page
  let className = 'panel video-panel';
  let title = 'Useful Videos';

  // use the larger layout on the Videos tab
  if (props.fullPage) {
    className = 'panel all-videos';
    title = 'Chess Videos';
  }

  // read the videos from props
  const videos = props.videos;


  return (
    <section className={className}>

      <h2>{title}</h2>

      <div className="video-list">
        {videos.map(video => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}
      </div>

    </section>
  );
}

// make VideoList available to other files
export default VideoList;
