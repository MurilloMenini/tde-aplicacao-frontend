import { Routes } from '@angular/router';
import { LivroListComponent } from './components/livro-list/livro-list';
import { LivroFormComponent } from './components/livro-form/livro-form';

export const routes: Routes = [
  { path: '', component: LivroListComponent },
  { path: 'novo', component: LivroFormComponent },
  { path: 'editar/:id', component: LivroFormComponent },
  { path: '**', redirectTo: '' }
];