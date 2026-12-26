import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [CurrencyPipe, DatePipe, PercentPipe, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

  nome = 'Júlia';

  resumo = {
    saldo: 2450,
    receitas: 3500,
    despesas: 1050
  };

  movimentacoes = [
    {
      id: 1,
      descricao: 'Supermercado',
      categoria: 'Alimentação',
      data: '2026-12-24',
      valor: 120,
      tipo: 'DESPESA'
    },
    {
      id: 2,
      descricao: 'Salário',
      categoria: 'Trabalho',
      data: '2026-12-22',
      valor: 3500,
      tipo: 'RECEITA'
    },
    {
      id: 3,
      descricao: 'Ônibus',
      categoria: 'Transporte',
      data: '2026-12-20',
      valor: 60,
      tipo: 'DESPESA'
    }
  ];

  meta = {
    nome: 'Viajar para Orlando',
    valorAtual: 21717.90,
    valorObjetivo: 25000,
    imagem: null as string | null
  };
}