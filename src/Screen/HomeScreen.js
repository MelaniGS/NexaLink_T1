import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { socialService } from '../Services/SocialService';

export const HomeScreen = ({ onNavigate }) => {
  const [posts, setPosts] = useState([...socialService.obtenerPublicaciones()]);
  const [newPost, setNewPost] = useState('');

  const handlePublish = () => {
    if (!newPost) return;
    socialService.crearPublicacion(newPost);
    setPosts([...socialService.obtenerPublicaciones()]);
    setNewPost('');
  };

  const handleLike = (id) => {
    socialService.darLike(id);
    setPosts([...socialService.obtenerPublicaciones()]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>NexaLink</Text>
        <TouchableOpacity onPress={() => onNavigate('profile')}>
          <View style={styles.miniAv}><Text>👤</Text></View>
        </TouchableOpacity>
      </View>

      <View style={styles.composer}>
        <TextInput 
          style={styles.input} 
          placeholder="¿Qué estás pensando?" 
          placeholderTextColor="#55557a"
          value={newPost}
          onChangeText={setNewPost}
        />
        <TouchableOpacity style={styles.pubBtn} onPress={handlePublish}>
          <Text style={styles.pubText}>Publicar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.feed}>
        {posts.map(post => {
          const user = socialService.obtenerUsuario(post.usuarioId);
          return (
            <View key={post.id} style={styles.post}>
              <View style={styles.pHeader}>
                <View style={styles.pAv}><Text>{user.avatar}</Text></View>
                <View>
                  <Text style={styles.pName}>{user.nombre}</Text>
                  <Text style={styles.pTime}>{post.fecha}</Text>
                </View>
              </View>
              <Text style={styles.pContent}>{post.contenido}</Text>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.action} onPress={() => handleLike(post.id)}>
                  <Text style={post.isLiked ? styles.active : styles.inactive}>{post.isLiked ? '❤️' : '🤍'} {post.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.action}>
                  <Text style={styles.inactive}>💬 {post.comentarios.length}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.action}>
                  <Text style={styles.inactive}>↗️ Compartir</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080f' },
  header: { height: 80, paddingTop: 40, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0f0f1a' },
  logo: { fontSize: 22, fontWeight: '900', color: '#7c3aed' },
  miniAv: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#1a1a2e', justifyContent: 'center', alignItems: 'center' },
  composer: { padding: 20, backgroundColor: '#161624', borderBottomWidth: 1, borderBottomColor: '#333' },
  input: { backgroundColor: '#1a1a2e', color: '#fff', padding: 12, borderRadius: 12, marginBottom: 10 },
  pubBtn: { backgroundColor: '#7c3aed', padding: 10, borderRadius: 8, alignItems: 'center' },
  pubText: { color: '#fff', fontWeight: 'bold' },
  feed: { flex: 1 },
  post: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1a1a2e' },
  pHeader: { flexDirection: 'row', gap: 12, marginBottom: 10 },
  pAv: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#7c3aed', justifyContent: 'center', alignItems: 'center' },
  pName: { color: '#fff', fontWeight: 'bold' },
  pTime: { color: '#55557a', fontSize: 11 },
  pContent: { color: '#f0f0fb', lineHeight: 22, marginBottom: 15 },
  actions: { flexDirection: 'row', gap: 20 },
  action: { flexDirection: 'row', alignItems: 'center' },
  inactive: { color: '#9090b0' },
  active: { color: '#f43f5e', fontWeight: 'bold' }
});
