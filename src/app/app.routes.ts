import { Routes } from '@angular/router';
import { Transacoes } from './pages/transacoes/transacoes';

export const routes: Routes = [
    {path: '', redirectTo:'transacoes',pathMatch:'full'},
    {path: 'transacoes', component:Transacoes}
];
