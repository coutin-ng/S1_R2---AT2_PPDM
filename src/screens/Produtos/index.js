import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, Alert, ScrollView } from 'react-native';
import InputSpinner from 'react-native-input-spinner';

export default function Produtos() {

    function adicionarCarrinho() {
        Alert.alert('Sucesso', `Produto(s) adicionado(s) com sucesso`);
    }

    return (
        <ScrollView>

            <View style={styles.card}>
                <Image
                    source={require('../../../assets/whey.jpg')}
                    style={styles.img}
                />
                <Text style={styles.nome}>Whey Protein</Text>
                <Text>R$ 150</Text>
                <Text style={styles.pix}>PIX: R$ 135</Text>

                <InputSpinner
                    min={1}
                    max={10}
                    step={1}
                    color='#2b4478'
                    colorMin='#3c558c'
                    colorMax='#243760'
                />

                <Pressable style={styles.botao} onPress={() => adicionarCarrinho()}>
                    <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
                </Pressable>
            </View>


            <View style={styles.card}>
                <Image
                    source={require('../../../assets/creatina.webp')}
                    style={styles.img}
                />
                <Text style={styles.nome}>Creatina</Text>
                <Text>R$ 90</Text>
                <Text style={styles.pix}>PIX: R$ 80</Text>

                <InputSpinner
                    min={1}
                    max={10}
                    step={1}
                    color='#2b4478'
                    colorMin='#3c558c'
                    colorMax='#243760'
                />

                <Pressable style={styles.botao} onPress={() => adicionarCarrinho()}>
                    <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
                </Pressable>
            </View>


            <View style={styles.card}>
                <Image
                    source={require('../../../assets/bcaa.webp')}
                    style={styles.img}
                />
                <Text style={styles.nome}>BCAA</Text>
                <Text>R$ 70</Text>
                <Text style={styles.pix}>PIX: R$ 60</Text>

                <InputSpinner
                    min={1}
                    max={10}
                    step={1}
                    color='#2b4478'
                    colorMin='#3c558c'
                    colorMax='#243760'
                />

                <Pressable style={styles.botao} onPress={() => adicionarCarrinho()}>
                    <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
                </Pressable>
            </View>


            <View style={styles.card}>
                <Image
                    source={require('../../../assets/pré treino.webp')}
                    style={styles.img}
                />
                <Text style={styles.nome}>Pré-Treino</Text>
                <Text>R$ 120</Text>
                <Text style={styles.pix}>PIX: R$ 105</Text>

                <InputSpinner
                    min={1}
                    max={10}
                    step={1}
                    color='#2b4478'
                    colorMin='#3c558c'
                    colorMax='#243760'
                />

                <Pressable style={styles.botao} onPress={() => adicionarCarrinho()}>
                    <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
                </Pressable>
            </View>


            <View style={styles.card}>
                <Image
                    source={require('../../../assets/hipercalórico.jpg')}
                    style={styles.img}
                />
                <Text style={styles.nome}>Hipercalórico</Text>
                <Text>R$ 140</Text>
                <Text style={styles.pix}>PIX: R$ 125</Text>

                <InputSpinner
                    min={1}
                    max={10}
                    step={1}
                    color='#2b4478'
                    colorMin='#3c558c'
                    colorMax='#243760'
                />

                <Pressable style={styles.botao} onPress={() => adicionarCarrinho()}>
                    <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
                </Pressable>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 15,
        margin: 10,
        backgroundColor: '#f0f8ff',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#4fb3d4'
    },
    img: {
        width: 100,
        height: 120,
        alignSelf: 'center'
    },
    nome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e3a5f'
    },
    pix: {
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#4fb3d4',
        borderRadius: 5,
        marginTop: 10,
        padding: 5,
        textAlign: 'center',
        backgroundColor: '#ffffff'
    },
    botao: {
        backgroundColor: '#4fb3d4',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    botaoTexto: {
        color: '#fff',
        fontWeight: 'bold'
    }
});