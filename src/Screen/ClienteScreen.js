import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { clienteServicio } from '../Services/ClienteServicio';

export const ClienteScreen = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const clientes = search ? clienteServicio.buscarClientePorNombre(search) : clienteServicio.listarClientes();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('home')}>
          <Text style={styles.back}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Listado de Clientes</Text>
      </View>

      <TextInput 
        style={styles.search}
        placeholder="Buscar por nombre..."
        placeholderTextColor="#55557a"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView style={styles.list}>
        {clientes.length === 0 ? (
          <Text style={styles.empty}>No se encontraron clientes.</Text>
        ) : (
          clientes.map(c => (
            <View key={c.id} style={styles.item}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{c.nombre} {c.apellido}</Text>
                <Text style={styles.itemEmail}>{c.email}</Text>
                <Text style={styles.itemPhone}>📞 {c.telefono}</Text>
              </View>
              <Text style={styles.itemDate}>{c.fechaRegistro}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={() => onNavigate('form')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080f' },
  header: { padding: 20, paddingTop: 40, backgroundColor: '#0f0f1a' },
  back: { color: '#7c3aed', fontWeight: 'bold', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  search: { margin: 20, backgroundColor: '#1a1a2e', color: '#fff', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#333' },
  list: { flex: 1, paddingHorizontal: 20 },
  item: { backgroundColor: '#161624', padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  itemEmail: { fontSize: 13, color: '#9090b0', marginTop: 2 },
  itemPhone: { fontSize: 13, color: '#06b6d4', marginTop: 2 },
  itemDate: { fontSize: 11, color: '#55557a' },
  empty: { textAlign: 'center', color: '#55557a', marginTop: 40 },
  fab: { position: 'absolute', bottom: 30, right: 30, width: 56, height: 56, borderRadius: 28, backgroundColor: '#7c3aed', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { fontSize: 32, color: '#fff', fontWeight: 'bold' }
});
