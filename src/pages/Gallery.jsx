import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import VideoCard from "../components/VideoCard";
import { projects } from "../data/projects";
import { videos } from "../data/videos";

export default function Gallery() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-custom" aria-label="breadcrumb">
            <Link to="/">Beranda</Link> / <span>Galeri</span>
          </nav>
        </div>
      </div>

      {/* Foto project */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Galeri Foto"
            title="Dokumentasi Proyek DEPANEL"
            desc="Foto-foto pemasangan dan hasil akhir proyek yang menggunakan panel beton ringan DEPANEL."
          />
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label="Video"
            title="Video DEPANEL"
            desc="Company profile, proses pemasangan, dan pengujian kekuatan produk."
          />
          <div className="video-grid">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
