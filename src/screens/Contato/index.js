import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Contato() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contato</Text>

      <Text>Telefone: (19) 1234-5678</Text>
      <Text>WhatsApp: (19) 91234-5678</Text>
      <Text>Endereço: Rua Exemplo, 123 - Campinas</Text>
      <Text>CNPJ: 12.345.678/0001-99</Text>
      <Text>Email: contato@world.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f8ff'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15
  }
});