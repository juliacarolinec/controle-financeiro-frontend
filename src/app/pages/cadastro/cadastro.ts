import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';
import { UsuarioRequest } from '../../models/usuario-request';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {

  private usuarioService = inject(UsuarioService);

  login = '';
  email = '';
  senha = '';
  confirmarSenha = '';

  mensagem = signal('');
  tipoMensagem = signal<'sucesso' | 'erro' | null>(null);
  cadastrando = signal(false);

  senhaVisivel = signal(false);
  confirmacaoVisivel = signal(false);

  cadastrar() {

    if (this.cadastrando()) {
      return;
    }

    if (!this.login.trim() || !this.email.trim() ||
      !this.senha.trim() || !this.confirmarSenha) {

      this.mensagem.set('Preencha todos os campos.');
      this.tipoMensagem.set('erro');
      return;
    }

    if (this.senha.length < 8) {
      this.mensagem.set('A senha deve possuir pelo menos 8 caracteres.');
      this.tipoMensagem.set('erro');
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      this.mensagem.set('As senhas não coincidem.');
      this.tipoMensagem.set('erro');
      return;
    }

    const usuario: UsuarioRequest = {
      login: this.login.trim(),
      email: this.email.trim(),
      senha: this.senha
    };

    this.cadastrando.set(true);

    this.usuarioService.cadastrarUsuario(usuario).subscribe({

      next: () => {
        this.mensagem.set('Cadastro realizado com sucesso!');
        this.tipoMensagem.set('sucesso');
        this.cadastrando.set(false);
        this.limparFormulario();
      },

      error: (erro) => {
        console.error('Status do cadastro:', erro.status);
        console.error('Erro ao cadastrar:', erro.message);

        this.mensagem.set('Não foi possível realizar o cadastro.');
        this.tipoMensagem.set('erro');
        this.cadastrando.set(false);
      }

    });
  }

  limparFormulario() {
    this.login = '';
    this.email = '';
    this.senha = '';
    this.confirmarSenha = '';
    this.senhaVisivel.set(false);
    this.confirmacaoVisivel.set(false);
  }

  alterarVisibilidadeSenha() {
    this.senhaVisivel.update(atual => !atual);
  }

  alterarVisibilidadeConfirmacao() {
    this.confirmacaoVisivel.update(atual => !atual);
  }
}