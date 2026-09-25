export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-card-media">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="project-card-overlay">
        <span className="project-card-category">{project.category}</span>
        <h3 className="project-card-title">{project.title}</h3>
        {project.location && (
          <p className="project-card-location">
            <i className="bi bi-geo-alt"></i> {project.location}
          </p>
        )}
      </div>
    </div>
  );
}
