import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../environments/environment';
import {
  Movie,
  MovieCreditsResponse,
  MovieSearchResponse,
  PersonDetails,
  PersonMovieCreditsResponse
} from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {
  private readonly apiUrl = 'https://api.themoviedb.org/3';
  private readonly imageUrl = 'https://image.tmdb.org/t/p';

  constructor(private http: HttpClient) {}

  getTrendingMovies(): Observable<MovieSearchResponse> {
    return this.http
      .get<MovieSearchResponse>(`${this.apiUrl}/trending/movie/day`, { params: this.params() })
      .pipe(catchError(error => this.handleError(error)));
  }

  searchMovies(query: string): Observable<MovieSearchResponse> {
    return this.http
      .get<MovieSearchResponse>(`${this.apiUrl}/search/movie`, {
        params: this.params().set('query', query)
      })
      .pipe(catchError(error => this.handleError(error)));
  }

  getMovieDetails(movieId: number): Observable<Movie> {
    return this.http
      .get<Movie>(`${this.apiUrl}/movie/${movieId}`, { params: this.params() })
      .pipe(catchError(error => this.handleError(error)));
  }

  getMovieCredits(movieId: number): Observable<MovieCreditsResponse> {
    return this.http
      .get<MovieCreditsResponse>(`${this.apiUrl}/movie/${movieId}/credits`, { params: this.params() })
      .pipe(catchError(error => this.handleError(error)));
  }

  getPersonDetails(personId: number): Observable<PersonDetails> {
    return this.http
      .get<PersonDetails>(`${this.apiUrl}/person/${personId}`, { params: this.params() })
      .pipe(catchError(error => this.handleError(error)));
  }

  getPersonMovieCredits(personId: number): Observable<PersonMovieCreditsResponse> {
    return this.http
      .get<PersonMovieCreditsResponse>(`${this.apiUrl}/person/${personId}/movie_credits`, { params: this.params() })
      .pipe(catchError(error => this.handleError(error)));
  }

  getImagePath(path: string | null | undefined, size = 'w500'): string {
    if (!path) {
      return '';
    }
    return `${this.imageUrl}/${size}${path}`;
  }

  private params(): HttpParams {
    return new HttpParams().set('api_key', environment.tmdbApiKey);
  }

  private handleError(error: unknown) {
    console.error('TMDB API error:', error);
    return throwError(() => new Error('Unable to load movie data. Check your API key and internet connection.'));
  }
}
