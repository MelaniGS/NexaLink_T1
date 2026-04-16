export class User {
  constructor(id, username, password, name, bio, avatar, avatarImg = null) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.name = name;
    this.handle = `@${username}`;
    this.bio = bio;
    this.avatar = avatar;
    this.avatarImg = avatarImg;
    this.followers = 0;
    this.following = 0;
    this.verified = false;
    this.posts = [];
    this.liked = []; // IDs of liked posts
    this.saved = []; // IDs of saved posts
  }

  updateStats(followers, following) {
    this.followers = followers;
    this.following = following;
  }
}
