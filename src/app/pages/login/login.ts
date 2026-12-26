import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  login = '';
  senha = '';

  senhaVisivel = signal(false);
  mensagem = signal('');

  alterarVisibilidadeSenha() {
    this.senhaVisivel.update(atual => !atual);
  }

  entrar() {
    if (!this.login.trim() || !this.senha) {
      this.mensagem.set('Preencha todos os campos.');
      return;
    }

    this.mensagem.set('A autenticação ainda não está disponível.');
  }
}
