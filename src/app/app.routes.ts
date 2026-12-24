import { Routes } from '@angular/router';
import { Transacoes } from './pages/transacoes/transacoes';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { Home } from './pages/home/home';
import { Sobre } from './pages/sobre/sobre';
import { Contato } from './pages/contato/contato';
import { Cadastro } from './pages/cadastro/cadastro';
import { Login } from './pages/login/login';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'sobre', component: Sobre },
      { path: 'contato', component: Contato },
      { path: 'cadastro', component: Cadastro},
      { path: 'login', component: Login}
    ]
  },

  { path: 'transacoes', component: Transacoes }
];
