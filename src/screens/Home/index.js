import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>World Suplementos</Text>
      <Text style={styles.descricao}>
        Somos uma empresa especializada em suplementação de alta qualidade, oferecendo produtos com os melhores preços do mercado.
      </Text>

      <Pressable style={styles.botao} onPress={() => navigation.navigate('Produtos')}>
        <Text style={styles.botaoTexto}>Ver Produtos</Text>
      </Pressable>

      <Pressable style={styles.botao} onPress={() => navigation.navigate('Contato')}>
        <Text style={styles.botaoTexto}>Contato</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f0f8ff'
  },
  logo: {
    width: 400,
    height: 200,
    marginBottom: 20,
    borderRadius: 10
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e3a5f'
  },
  descricao: {
    textAlign: 'center',
    marginVertical: 15,
    color: '#333'
  },
  botao: {
    backgroundColor: '#4fb3d4',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    width: '80%',
    alignItems: 'center'
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold'
  }
});