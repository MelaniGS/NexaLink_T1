import { Usuario } from '../Entity/Usuario';
import { Publicacion } from '../Entity/Publicacion';

class SocialService {
  constructor() {
    this.usuarios = [
      new Usuario(1, 'demo', '1234', 'Alejandro Ruiz', '✨ Diseño y Código', '👨‍💻'),
      new Usuario(2, 'sofia', '1234', 'Sofía Martínez', '🎨 Artista Digital', '👩‍🎨')
    ];
    this.publicaciones = [
      new Publicacion(101, 2, '¡Nuevo proyecto de diseño finalizado! 🎨 #UXUI'),
      new Publicacion(102, 1, 'Programando mi primera App móvil con React Native 🚀'),
    ];
    this.currentUser = this.usuarios[0];
  }

  obtenerPublicaciones() {
    return this.publicaciones;
  }

  obtenerUsuario(id) {
    return this.usuarios.find(u => u.id === id);
  }

  crearPublicacion(contenido) {
    const nueva = new Publicacion(Date.now(), this.currentUser.id, contenido);
    this.publicaciones.unshift(nueva);
    return nueva;
  }

  darLike(publicacionId) {
    const post = this.publicaciones.find(p => p.id === publicacionId);
    if (post) post.toggleLike();
  }

  comentar(publicacionId, texto) {
    const post = this.publicaciones.find(p => p.id === publicacionId);
    if (post) post.agregarComentario(this.currentUser.id, texto);
  }

  actualizarPerfil(nombre, bio) {
    this.currentUser.nombre = nombre;
    this.currentUser.bio = bio;
  }
}

export const socialService = new SocialService();
