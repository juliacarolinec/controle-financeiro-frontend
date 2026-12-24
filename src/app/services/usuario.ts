import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UsuarioRequest } from '../models/usuario-request';

@Service()
export class UsuarioService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/usuarios';

    cadastrarUsuario(usuario: UsuarioRequest) {
        return this.http.post<void>(this.apiUrl, usuario);
    }
}
