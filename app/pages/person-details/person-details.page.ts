import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { Movie, PersonDetails } from '../../models/movie.model';
import { TmdbService } from '../../services/tmdb.service';

@Component({
  selector: 'app-person-details',
  templateUrl: './person-details.page.html',
  styleUrls: ['./person-details.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class PersonDetailsPage implements OnInit {
  person?: PersonDetails;
  movies: Movie[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tmdbService: TmdbService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.errorMessage = 'No person selected.';
      return;
    }

    this.loadPerson(id);
  }

  openMovie(movie: Movie): void {
    this.router.navigate(['/movie-details', movie.id], { state: { movie } });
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

  hasAka(): boolean {
    return !!this.person?.also_known_as && this.person.also_known_as.length > 0;
  }

  private loadPerson(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    forkJoin({
      details: this.tmdbService.getPersonDetails(id),
      credits: this.tmdbService.getPersonMovieCredits(id)
    }).subscribe({
      next: response => {
        this.person = response.details;
        this.movies = this.uniqueMovies([...(response.credits.cast || []), ...(response.credits.crew || [])]);
        this.loading = false;
      },
      error: error => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  private uniqueMovies(movies: Movie[]): Movie[] {
    const seen = new Set<number>();

    return movies
      .filter(movie => {
        if (!movie.id || seen.has(movie.id)) {
          return false;
        }
        seen.add(movie.id);
        return true;
      })
      .sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''));
  }
}
