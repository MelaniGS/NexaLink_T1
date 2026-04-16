export class Usuario {
  constructor(id, username, password, nombre, bio, avatar) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.nombre = nombre;
    this.handle = `@${username}`;
    this.bio = bio;
    this.avatar = avatar; // Puede ser un emoji o URL
    this.seguidores = 0;
    this.seguidos = 0;
    this.publicacionesCount = 0;
  }
}
