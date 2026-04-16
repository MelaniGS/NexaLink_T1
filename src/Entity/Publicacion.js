export class Publicacion {
  constructor(id, usuarioId, contenido, imagen = null) {
    this.id = id;
    this.usuarioId = usuarioId;
    this.contenido = contenido;
    this.imagen = imagen;
    this.likes = 0;
    this.comentarios = [];
    this.fecha = new Date().toLocaleTimeString();
    this.isLiked = false;
  }

  toggleLike() {
    this.isLiked = !this.isLiked;
    this.likes += this.isLiked ? 1 : -1;
  }

  agregarComentario(usuarioId, texto) {
    this.comentarios.push({
      id: Date.now(),
      usuarioId,
      texto,
      fecha: 'Ahora'
    });
  }
}
