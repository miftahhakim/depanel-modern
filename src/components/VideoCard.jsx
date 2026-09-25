export default function VideoCard({ video }) {
  return (
    <div className="video-card">
      <div className="video-card-media">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="video-play-btn">
          <i className="bi bi-play-fill"></i>
        </div>
      </div>
      <div className="video-card-body">
        <h3 className="video-card-title">{video.title}</h3>
        <p className="video-card-desc">{video.description}</p>
      </div>
    </div>
  );
}
