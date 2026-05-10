import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class FavouritesService {
  private readonly storageKey = 'movie-app-favourites';
  private readonly favouritesSubject = new BehaviorSubject<Movie[]>(this.loadFavourites());

  favourites$ = this.favouritesSubject.asObservable();

  getFavourites(): Movie[] {
    return this.favouritesSubject.value;
  }

  isFavourite(movieId: number): boolean {
    return this.getFavourites().some(movie => movie.id === movieId);
  }

  addFavourite(movie: Movie): void {
    if (this.isFavourite(movie.id)) {
      return;
    }

    const updated = [...this.getFavourites(), movie];
    this.saveFavourites(updated);
  }

  removeFavourite(movieId: number): void {
    const updated = this.getFavourites().filter(movie => movie.id !== movieId);
    this.saveFavourites(updated);
  }

  toggleFavourite(movie: Movie): void {
    if (this.isFavourite(movie.id)) {
      this.removeFavourite(movie.id);
    } else {
      this.addFavourite(movie);
    }
  }

  private loadFavourites(): Movie[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveFavourites(movies: Movie[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(movies));
    this.favouritesSubject.next(movies);
  }
}
