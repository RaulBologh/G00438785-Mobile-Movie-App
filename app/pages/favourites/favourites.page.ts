import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { Movie } from '../../models/movie.model';
import { FavouritesService } from '../../services/favourites.service';
import { TmdbService } from '../../services/tmdb.service';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class FavouritesPage implements OnInit {
  favourites: Movie[] = [];

  constructor(
    private favouritesService: FavouritesService,
    private tmdbService: TmdbService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.favouritesService.favourites$.subscribe(movies => {
      this.favourites = movies;
    });
  }

  openMovie(movie: Movie): void {
    this.router.navigate(['/movie-details', movie.id], { state: { movie } });
  }

  remove(movie: Movie): void {
    this.favouritesService.removeFavourite(movie.id);
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  imagePath(path: string | null | undefined): string {
    return this.tmdbService.getImagePath(path);
  }
}
