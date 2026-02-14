import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { FavoritesPage } from './pages/favorites-page/favorites-page';

export const routes: Routes = [
      {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full'
  },
    {
        path: 'pokemon', component: HomePage
    },
    {path: 'favoritos', component: FavoritesPage}
];
