import { useState } from "react";

// Konversi URL YouTube biasa jadi format embed
function toEmbedUrl(url) {
  if (!url || url === "#") return null;
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function VideoCard({ video }) {
  const [open, setOpen] = useState(false);
  const embedUrl = toEmbedUrl(video.videoUrl);

  return (
    <>
      <div className="video-card" onClick={() => setOpen(true)}>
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

      {/* Modal player */}
      {open && (
        <div className="video-modal" onClick={() => setOpen(false)}>
          <div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="video-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Tutup video"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <h4 className="video-modal-title">{video.title}</h4>
            {embedUrl ? (
              <div className="video-modal-frame">
                <iframe
                  src={`${embedUrl}?autoplay=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="video-modal-placeholder">
                <i className="bi bi-camera-video-off"></i>
                <p>Video segera tersedia.</p>
                <span>
                  Hubungi kami untuk request video dokumentasi tertentu.
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
