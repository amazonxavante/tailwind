import { Routes } from '@angular/router';
import { Navbar } from './store/navbar/navbar';
import { About } from './store/about/about';
import { Price } from './store/price/price';
import { Contact } from './store/contact/contact';

export const routes: Routes = [

{
    path: 'navbar',
    component: Navbar
},
{
    path: 'about',
    component: About
},

{
    path: 'price',
    component: Price
},
{
    path: 'contact',
    component: Contact
},




];
