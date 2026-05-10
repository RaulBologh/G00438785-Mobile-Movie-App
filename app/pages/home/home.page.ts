import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { environment } from '../../../environments/environment';
import { Movie } from '../../models/movie.model';
import { TmdbService } from '../../services/tmdb.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class HomePage implements OnInit {
  studentNumber = environment.studentNumber;
  searchText = '';
  movies: Movie[] = [];
  heading = "Today's Trending Movies";
  loading = false;
  errorMessage = '';

  constructor(private tmdbService: TmdbService, private router: Router) {}

  ngOnInit(): void {
    this.loadTrendingMovies();
  }

  search(): void {
    const query = this.searchText.trim();

    if (!query) {
      this.loadTrendingMovies();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.heading = `${query} Movies`;

    this.tmdbService.searchMovies(query).subscribe({
      next: response => {
        this.movies = response.results;
        this.loading = false;
      },
      error: error => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  openMovie(movie: Movie): void {
    this.router.navigate(['/movie-details', movie.id], { state: { movie } });
  }

  openFavourites(): void {
    this.router.navigate(['/favourites']);
  }

  imagePath(path: string | null | undefined): string {
    return this.tmdbService.getImagePath(path);
  }

  private loadTrendingMovies(): void {
    this.loading = true;
    this.errorMessage = '';
    this.heading = "Today's Trending Movies";

    this.tmdbService.getTrendingMovies().subscribe({
      next: response => {
        this.movies = response.results;
        this.loading = false;
      },
      error: error => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }
}
