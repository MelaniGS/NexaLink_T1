import { User } from '../Entity/User';
import { Post } from '../Entity/Post';

export const INITIAL_USERS = [
  new User(1, 'demo', '1234', 'Alejandro Ruiz', '✨ Amante del diseño y la tecnología\n📍 Ciudad de México', '👨‍💻'),
  new User(2, 'sofia_m', '1234', 'Sofía Martínez', '🎨 Diseñadora UX/UI | Creadora de contenido', '👩‍🎨'),
  new User(3, 'carlos_dev', '1234', 'Carlos Vega', '💻 Full-Stack Developer | Open Source', '👨‍💼'),
];

// Seed some properties
INITIAL_USERS[0].verified = true;
INITIAL_USERS[1].verified = true;

export const INITIAL_POSTS = [
  new Post(101, 2, '¡Terminé mi nuevo proyecto de diseño! 🎨 ¿Qué opinan?', null, '🎨'),
  new Post(102, 3, 'Acabo de lanzar mi librería de componentes open source 🚀', null, '💻'),
];

export const TRENDING = [
  { tag: '#DesignChallenge', count: '12.4K posts', icon: '🎨' },
  { tag: '#TechLatam', count: '8.9K posts', icon: '💻' },
  { tag: '#Fotografía', count: '45.1K posts', icon: '📸' },
];
