import { Component } from '@angular/core';
import { USUARIOS_FALSOS } from '../usuarios-falsos';
const indiceAleatorio = Math.floor(Math.random() * USUARIOS_FALSOS.length);

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.html',
  styleUrl: './usuario.css'
})
export class Usuario {
  usuarioSeleccionado = USUARIOS_FALSOS[indiceAleatorio];

  get rutaImagen(){
    return 'assets/usuarios/'+ this.usuarioSeleccionado.avatar;
  };

  get rutaNombre(){
    return this.usuarioSeleccionado.nombre;
  };

  alSeleccionarUsuario(){
    const indiceAleatorio = Math.floor(Math.random() * USUARIOS_FALSOS.length);
    this.usuarioSeleccionado = USUARIOS_FALSOS[indiceAleatorio];
    console.log(this.usuarioSeleccionado.id);
  };
}
