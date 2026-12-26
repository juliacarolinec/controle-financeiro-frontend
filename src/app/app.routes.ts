import { Routes } from '@angular/router';
import { Transacoes } from './pages/transacoes/transacoes';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { Home } from './pages/home/home';
import { Sobre } from './pages/sobre/sobre';
import { Contato } from './pages/contato/contato';
import { Cadastro } from './pages/cadastro/cadastro';
import { Login } from './pages/login/login';
import { PrivateLayout } from './layouts/private-layout/private-layout';
import { Inicio } from './pages/inicio/inicio';
import { Metas } from './pages/metas/metas';
import { Analises } from './pages/analises/analises';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'sobre', component: Sobre },
      { path: 'contato', component: Contato },
      { path: 'cadastro', component: Cadastro },
      { path: 'login', component: Login }
    ]
  },
  {
    path: 'app',
    component: PrivateLayout,
    children: [
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
      { path: 'inicio', component: Inicio },
      { path: 'metas', component: Metas },
      { path: 'analises', component: Analises },
      { path: 'perfil', component: Perfil }
    ]
  },
  { path: 'transacoes', component: Transacoes }
];
