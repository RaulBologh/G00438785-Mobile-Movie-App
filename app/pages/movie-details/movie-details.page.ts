import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { CreditPerson, Movie } from '../../models/movie.model';
import { FavouritesService } from '../../services/favourites.service';
import { TmdbService } from '../../services/tmdb.service';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class MovieDetailsPage implements OnInit {
  movie?: Movie;
  cast: CreditPerson[] = [];
  crew: CreditPerson[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tmdbService: TmdbService,
    private favouritesService: FavouritesService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.errorMessage = 'No movie selected.';
      return;
    }

    this.loadMovie(id);
  }

  toggleFavourite(): void {
    if (!this.movie) {
      return;
    }
    this.favouritesService.toggleFavourite(this.movie);
  }

  isFavourite(): boolean {
    return this.movie ? this.favouritesService.isFavourite(this.movie.id) : false;
  }

  openPerson(person: CreditPerson): void {
    this.router.navigate(['/person-details', person.id]);
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  openFavourites(): void {
    this.router.navigate(['/favourites']);
  }

  imagePath(path: string | null | undefined): string {
    return this.tmdbService.getImagePath(path);
  }

  private loadMovie(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    forkJoin({
      details: this.tmdbService.getMovieDetails(id),
      credits: this.tmdbService.getMovieCredits(id)
    }).subscribe({
      next: response => {
        this.movie = response.details;
        this.cast = response.credits.cast || [];
        this.crew = response.credits.crew || [];
        this.loading = false;
      },
      error: error => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }
}
