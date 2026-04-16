export class Post {
  constructor(id, userId, content, image = null, emoji = '📝', privacy = 'public') {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.image = image;
    this.emoji = emoji;
    this.likes = 0;
    this.comments = [];
    this.shares = 0;
    this.timestamp = new Date();
    this.privacy = privacy;
    this.liked = false;
    this.saved = false;
  }

  addComment(comment) {
    this.comments.push(comment);
  }

  toggleLike() {
    this.liked = !this.liked;
    this.likes += this.liked ? 1 : -1;
  }
}

export class Comment {
  constructor(id, userId, text) {
    this.id = id;
    this.userId = userId;
    this.text = text;
    this.time = 'Ahora';
    this.likes = 0;
    this.liked = false;
  }
}
