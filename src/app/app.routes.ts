import { Routes } from '@angular/router';
import { Homepage } from '../components/pages/homepage/homepage';
import { BookList } from '../components/pages/book-pages/book-list/book-list';
import { BookAdd } from '../components/pages/book-pages/book-add/book-add';

export const routes: Routes = [
    {path : '' , component : Homepage},
    {path : 'book-list' , component : BookList},
    {path : 'book-add' , component : BookAdd},
];
