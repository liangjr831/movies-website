import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieById, getAllMovies } from "@/lib/data";

export function generateStaticParams() {
  return getAllMovies().map((_, i) => ({ id: String(i) }));
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function FilmIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
      <path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" />
    </svg>
  );
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = parseInt(id, 10);
  const movie = getMovieById(index);

  if (!movie) {
    notFound();
  }

  return (
    <main className="container detail-page">
      <Link href="/" className="back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        返回列表
      </Link>

      <div className="detail-header">
        <div className="detail-poster">🎬</div>
        <div className="detail-info">
          <h1 className="detail-title">{movie.title}</h1>
          <p className="detail-director">{movie.director.name} · {movie.director.region}</p>

          <div className="detail-meta">
            <span className="detail-rating-large">
              <StarIcon />
              {movie.rating}
            </span>
            <span className="detail-meta-item">
              <CalendarIcon />
              {movie.year}
            </span>
            <span className="detail-meta-item">
              <ClockIcon />
              {movie.duration} 分钟
            </span>
            <span className="detail-meta-item">
              <FilmIcon />
              {movie.genre.join(" / ")}
            </span>
            <span className="detail-meta-item">
              <GlobeIcon />
              {movie.region.join(" / ")}
            </span>
          </div>
        </div>
      </div>

      <div className="detail-summary">
        <p>{movie.summary}</p>
      </div>
    </main>
  );
}
