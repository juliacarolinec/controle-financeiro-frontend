import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contato',
  imports: [FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css'
})
export class Contato {

  nome = '';
  email = '';
  assunto = '';
  mensagem = '';

  status = signal('');

  enviar(formulario: NgForm) {

    if (formulario.invalid) {
      formulario.form.markAllAsTouched();
      this.status.set('Preencha os campos corretamente.');
      return;
    }

    this.status.set(
      'O envio ainda não está disponível. Nenhuma mensagem foi enviada.'
    );
  }
}