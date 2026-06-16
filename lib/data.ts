import moviesData from "../movies.json" with { type: "json" };

export interface Director {
  name: string;
  region: string;
}

export interface Movie {
  title: string;
  director: Director;
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

interface MoviesResponse {
  movies: Movie[];
}

const data = moviesData as MoviesResponse;

export function getAllMovies(): Movie[] {
  return data.movies;
}

export function getMovieById(id: number): Movie | undefined {
  return data.movies[id];
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return data.movies;

  return data.movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}

export function getTotalCount(): number {
  return data.movies.length;
}
