import { INITIAL_USERS, INITIAL_POSTS } from './MockData';

class DatabaseService {
  constructor() {
    this.users = [...INITIAL_USERS];
    this.posts = [...INITIAL_POSTS];
    this.currentUser = null;
  }

  getUser(id) {
    return this.users.find(u => u.id === id);
  }

  getPosts() {
    return this.posts.sort((a, b) => b.timestamp - a.timestamp);
  }

  addPost(post) {
    this.posts.unshift(post);
    if (this.currentUser) {
      this.currentUser.posts.unshift(post);
    }
  }

  login(username, password) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      this.currentUser = user;
      return user;
    }
    return null;
  }
}

export const dbService = new DatabaseService();
