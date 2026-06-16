"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { getAllMovies, searchMovies, type Movie } from "@/lib/data";

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  return (
    <Link href={`/movie/${index}`} className="movie-card">
      <h2 className="movie-title">{movie.title}</h2>
      <div className="movie-meta">
        <span className="movie-rating">
          <StarIcon />
          {movie.rating}
        </span>
        <span>{movie.year}</span>
        <span>{movie.director.name}</span>
      </div>
      <div className="movie-genres">
        {movie.genre.map((g) => (
          <span key={g} className="genre-tag">{g}</span>
        ))}
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState("");

  const movies = useMemo(() => {
    if (!query.trim()) return getAllMovies();
    return searchMovies(query);
  }, [query]);

  return (
    <>
      <header>
        <div className="container">
          <div className="site-title">
            <span>经典</span>电影
          </div>
          <div className="search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="搜索片名、导演或类型..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </header>
      <main className="container">
        <div className="result-count">
          {query ? `找到 ${movies.length} 部影片` : `共 ${movies.length} 部经典影片`}
        </div>
        {movies.length > 0 ? (
          <div className="movie-grid">
            {movies.map((movie, i) => (
              <MovieCard key={i} movie={movie} index={i} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>未找到匹配 "{query}" 的影片</p>
          </div>
        )}
      </main>
    </>
  );
}
