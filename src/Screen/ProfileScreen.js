import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { socialService } from '../Services/SocialService';

export const ProfileScreen = ({ onNavigate }) => {
  const user = socialService.currentUser;
  const isEditing = false; // Manejado por navegación en App.js

  return (
    <ScrollView style={styles.container}>
      <View style={styles.cover}></View>
      <View style={styles.pInfo}>
        <View style={styles.avWrap}>
          <View style={styles.av}><Text style={styles.avTxt}>{user.avatar}</Text></View>
        </View>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.name}>{user.nombre}</Text>
            <Text style={styles.handle}>{user.handle}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => onNavigate('edit')}>
            <Text style={styles.editBtnTxt}>Editar Perfil</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.bio}>{user.bio}</Text>
        
        <View style={styles.stats}>
          <View style={styles.sItem}><Text style={styles.sVal}>1.2K</Text><Text style={styles.sLbl}>Seguidores</Text></View>
          <View style={styles.sItem}><Text style={styles.sVal}>382</Text><Text style={styles.sLbl}>Seguidos</Text></View>
        </View>
      </View>
      
      <View style={styles.tabs}>
        <Text style={[styles.tab, styles.tabActive]}>Publicaciones</Text>
        <Text style={styles.tab}>Guardados</Text>
      </View>

      <TouchableOpacity style={styles.backHome} onPress={() => onNavigate('home')}>
        <Text style={styles.backHomeTxt}>← Volver al Feed</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export const EditProfileScreen = ({ onNavigate }) => {
  const user = socialService.currentUser;
  const [name, setName] = useState(user.nombre);
  const [bio, setBio] = useState(user.bio);

  const handleSave = () => {
    socialService.actualizarPerfil(name, bio);
    alert('✅ Perfil actualizado');
    onNavigate('profile');
  };

  return (
    <View style={styles.container}>
      <View style={styles.formHeader}>
        <TouchableOpacity onPress={() => onNavigate('profile')}>
          <Text style={styles.cancel}>Cancelar</Text>
        </TouchableOpacity>
        <Text style={styles.formTitle}>Editar Perfil</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.save}>Guardar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput style={styles.formInput} value={name} onChangeText={setName} />
        
        <Text style={styles.label}>Biografía</Text>
        <TextInput style={[styles.formInput, { height: 100 }]} value={bio} onChangeText={setBio} multiline />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080f' },
  cover: { height: 120, backgroundColor: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)', opacity: 0.5 },
  pInfo: { padding: 20, marginTop: -40 },
  avWrap: { marginBottom: 15 },
  av: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1a1a2e', borderWidth: 4, borderColor: '#08080f', justifyContent: 'center', alignItems: 'center' },
  avTxt: { fontSize: 32 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  handle: { color: '#9090b0', fontSize: 14 },
  editBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#333' },
  editBtnTxt: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  bio: { color: '#f0f0fb', lineHeight: 22, marginBottom: 20 },
  stats: { flexDirection: 'row', gap: 24, paddingVertical: 15, borderTopWidth: 1, borderTopColor: '#1a1a2e' },
  sItem: { alignItems: 'center' },
  sVal: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  sLbl: { color: '#55557a', fontSize: 12 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#1a1a2e' },
  tab: { flex: 1, padding: 15, textAlign: 'center', color: '#55557a', fontWeight: 'bold' },
  tabActive: { color: '#7c3aed', borderBottomWidth: 2, borderBottomColor: '#7c3aed' },
  backHome: { padding: 20, alignItems: 'center' },
  backHomeTxt: { color: '#7c3aed', fontWeight: 'bold' },
  formHeader: { height: 100, paddingTop: 40, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0f0f1a' },
  formTitle: { color: '#fff', fontWeight: 'bold', fontSize: 17 },
  cancel: { color: '#f43f5e' },
  save: { color: '#06b6d4', fontWeight: 'bold' },
  form: { padding: 20 },
  label: { color: '#9090b0', marginBottom: 8, fontSize: 12, textTransform: 'uppercase' },
  formInput: { backgroundColor: '#1a1a2e', color: '#fff', padding: 12, borderRadius: 10, marginBottom: 20, borderWeight: 1, borderColor: '#333' }
});
