import React, {useState} from "react";
import { View, Text, StyleSheet, Button, FlatList, Image, Modal, TouchableOpacity } from "react-native";

function Lista(){
    //Simular um objeto de dados //array, matriz, vetor, lista

        const [modalVisible, setModalVisible] = useState(false);
        const [produtoSelecionado, setProdutoSelecionado] = useState(null);

        const produtos =[
            {id: 1, nome: "Queijo", preco: 20.00, desc: "Queijo Minas Frescal", imagem: require('../assets/queijo.png')},
            {id: 2, nome: "Presunto", preco: 20.00, desc: "Presunto Sadia", imagem: require('../assets/presunto.png')},
            {id: 3, nome: "Pão Australiano", preco: 20.00, desc: "Pão australiano", imagem: require('../assets/paoAustraliano.png')},
            {id: 4, nome: "Leite Integral", preco: 20.00, desc: "Leite Itambé", imagem: require('../assets/leite.png')},
            {id: 5, nome: "Café", preco: 200.00, desc: "GuiMa Café", imagem: require('../assets/cafe.png')},
            {id: 6, nome: "Achocolatado", preco: 20.00, desc: "Toddy", imagem: require('../assets/achocolatado.png')},
            {id: 7, nome: "Manteiga", preco: 20.00, desc: "Manteiga Aviação", imagem: require('../assets/manteiga.png')},
            {id: 8, nome: "Iogurte", preco: 20.00, desc: "Iogurte Grego", imagem: require('../assets/iogurte.png')},
            {id: 9, nome: "Requeijão", preco: 20.00, desc: "Requeijão Cremoso", imagem: require('../assets/requeijao.png')},
            {id: 10, nome: "Creme de Leite", preco: 20.00, desc: "Creme de Leite Itambé", imagem: require('../assets/cremeDeLeite.png')},
            {id: 11, nome: "Suco de Laranja", preco: 20.00, desc: "Suco de Laranja Integral", imagem: require('../assets/sucoDeLaranja.png')},
            {id: 12, nome: "Suco de Uva", preco: 20.00, desc: "Suco de Uva Integral", imagem: require('../assets/sucoDeUva.png')}
        ];
    return(

        <View style={css.caixa}>
            <Text style={css.Lista}>Lista de Produtos</Text>
            <FlatList
                data={produtos}
                keyExtractor={(item)=>{item.id.toString()}}
                renderItem={({item})=>{
                    return(
                        <View style={css.itemLista}>
                            <Text><Text style = {css.negrito}>Nome:</Text> {item.nome}</Text>
                            <Text><Text style = {css.negrito}>Preço:</Text> {item.preco}</Text>
                            <Image source={item.imagem} style={{width:100, height:100}} />
                            <Button 
                                title="Comprar" 
                                onPress={()=>{
                                    setProdutoSelecionado(item);
                                    setModalVisible(true);
                                }} 
                            />
                        </View>
                    )
                }}
            />
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={()=>setModalVisible(false)}
            >
                <View style={css.modalContainer}>
                    <View style={css.modalContent}>
                        {produtoSelecionado && (
                            <>
                                <Text style={{fontWeight: 'bold', fontSize: 18}}> Descrição</Text>
                                <Text>{produtoSelecionado.desc}</Text>
                                <Image source={produtoSelecionado.imagem} style={{width:150, height:150, marginVertical:10}} />

                                <TouchableOpacity onPress={() => setModalVisible(false)} style={css.fecharBtn}>
                                    <Text style={{color: 'white'}}>Fechar</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={css.finalizarCompra}
                                    onPress={() => {
                                        alert(`Compra do ${produtoSelecionado.nome} finalizada com sucesso!`);
                                        setModalVisible(false);
                                    }}
                                >
                                    <Text style={{color: 'white'}}>Finalizar Compra</Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    )
}
export default Lista;

const css = StyleSheet.create({
        "caixa": {
            marginTop: 50,
            width: '90%',
        },
        
        "Lista":{
            backgroundColor: '#ccc',
            marginBottom: 10,
            padding: 10,
            fontSize: 20,
            height: 50,
            justifyContent: 'center',
            alignItems: 'center',
        },

        "itemLista":{
            backgroundColor: '#33bbcc',
            border: '1px solid black',
            borderRadius: 10,
            margin: "10px",
        },
        itemLista:{
        backgroundColor: '#33bbcc',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 10,
        margin: 10,
        padding: 10,
        },
        modalContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
        },
        modalContent: {
            backgroundColor: 'white',
            padding: 20,
            borderRadius: 10,
            alignItems: 'center',
        },
        fecharBtn: {
            marginTop: 15,
            backgroundColor: '#33bbcc',
            padding: 10,
            borderRadius: 5,
        },
        finalizarCompra:{
            backgroundColor: 'green',
            borderRadius: 5,
            padding: 10,
            marginTop: 10,
        },
        negrito:{
            fontWeight: 'bold',
        }
})