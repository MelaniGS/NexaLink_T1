import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { clienteServicio } from '../Services/ClienteServicio';

export const ClienteForm = ({ onNavigate }) => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');

  const guardar = () => {
    if (!nombre || !apellido || !email || !telefono) {
      alert('Por favor, completa todos los campos obligatorios');
      return;
    }
    clienteServicio.agregarCliente(nombre, apellido, email, telefono, direccion);
    alert('✅ Cliente registrado con éxito');
    onNavigate('list');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('home')}>
          <Text style={styles.back}>← Cancelar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Nuevo Registro</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nombre *</Text>
        <TextInput style={styles.input} value={nombre} onChangeText={setNombre} placeholder="Eje: Juan" placeholderTextColor="#55557a" />

        <Text style={styles.label}>Apellido *</Text>
        <TextInput style={styles.input} value={apellido} onChangeText={setApellido} placeholder="Eje: Pérez" placeholderTextColor="#55557a" />

        <Text style={styles.label}>Correo Electrónico *</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="Ej: juan@mail.com" placeholderTextColor="#55557a" />

        <Text style={styles.label}>Teléfono *</Text>
        <TextInput style={styles.input} value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" placeholder="Ej: 12345678" placeholderTextColor="#55557a" />

        <Text style={styles.label}>Dirección</Text>
        <TextInput style={[styles.input, styles.textArea]} value={direccion} onChangeText={setDireccion} multiline placeholder="Dirección completa..." placeholderTextColor="#55557a" />

        <TouchableOpacity style={styles.btn} onPress={guardar}>
          <Text style={styles.btnText}>Registrar Cliente</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080f' },
  header: { padding: 20, paddingTop: 40, backgroundColor: '#0f0f1a' },
  back: { color: '#f43f5e', fontWeight: 'bold', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  form: { padding: 20 },
  label: { color: '#9090b0', fontSize: 13, marginBottom: 6, fontWeight: 'bold', textTransform: 'uppercase' },
  input: { backgroundColor: '#1a1a2e', color: '#fff', padding: 14, borderRadius: 12, marginBottom: 20, fontSize: 16, borderWidth: 1, borderColor: '#333' },
  textArea: { height: 100, textAlignVertical: 'top' },
  btn: { backgroundColor: '#7c3aed', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10, shadowColor: '#7c3aed', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
