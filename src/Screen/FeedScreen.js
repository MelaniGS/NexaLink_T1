import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { dbService } from '../Services/DatabaseService';

export const FeedScreen = ({ onNavigate }) => {
  const posts = dbService.getPosts();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Para ti</Text>
      </View>
      {posts.map(post => {
        const user = dbService.getUser(post.userId);
        return (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}><Text>{user.avatar}</Text></View>
              <View>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.handle}>{user.handle}</Text>
              </View>
            </View>
            <Text style={styles.content}>{post.content}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080f' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1a1a2e' },
  title: { fontSize: 24, fontWeight: '800', color: '#fff' },
  postCard: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1a1a2e' },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#7c3aed', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  name: { color: '#fff', fontWeight: 'bold' },
  handle: { color: '#9090b0', fontSize: 12 },
  content: { color: '#f0f0fb', lineHeight: 22 }
});
