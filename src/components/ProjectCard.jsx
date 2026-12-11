export default function ProjectCard({ project, onClick }) {
  const cover = project.photos?.[0];
  const photoCount = project.photos?.length || 0;

  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-card-media">
        {cover && (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
        {photoCount > 1 && (
          <span className="project-photo-count">
            <i className="bi bi-images"></i> {photoCount}
          </span>
        )}
      </div>
      <div className="project-card-overlay">
        <span className="project-card-category">{project.categoryLabel}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <div className="project-card-meta">
          {project.location &&
            project.location !== "DATA PERLU DIKONFIRMASI" && (
              <span>
                <i className="bi bi-geo-alt"></i> {project.location}
              </span>
            )}
          {project.year && project.year !== "DATA PERLU DIKONFIRMASI" && (
            <span>
              <i className="bi bi-calendar3"></i> {project.year}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
