import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { CalcularChurrasComponent } from './pages/calcular-churras/calcular-churras.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'churrasco',
    children: [{ path: 'novo', component: CalcularChurrasComponent}]},
  { path: 'pagina-encontrada', component: PageNotFoundComponent },
  { path: '**', component: PageNotFoundComponent }
];
