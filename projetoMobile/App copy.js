import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Image, ScrollView } from 'react-native';
import Lista from './components/Lista';
//html
export default function App() {
  //head
  const [ nome, setNome ] = useState("Nada no momento");
  const [img, setImg] = useState(require('./assets/batatapodi.png'));
  //npx expo start
  //body

  const trocaImagem=(x)=>{
    if(x == "Batatapodi"){
      setImg(require('./assets/batatapodi.png'))
    }
    if(x == "Maracuja"){
      setImg(require('./assets/maracuja.png'))
    }
    if(x == "Batata"){
      setImg(require('./assets/batata.png'))
    }
  }

  //{ nomeImagem == "Batata" && <Image source={require('./assets/batata.png')} /> }
  //{ nomeImagem == "Maracuja" && <Image source={require('./assets/maracuja.png')} /> }
  //<Text>Escreva Batata ou Maracuja pra ver a magia</Text>
  return (
    <ScrollView>
      <View style={styles.container}>
        
        <Text style={{
          fontSize: 20,
          color: 'blue',
          fontWeight: 'bold'
          }}>Nome: </Text>

        <TextInput 
          style = {{ 
            border: '1px solid black',
            width: '100%',
            margin: 5,
            height: 30
          }}
          onChangeText={(x)=>{setNome(x)}}
        />

        <Button 
          title='Clicar'
          color='blue'
          onPress={() => {trocaImagem( nome )}}
        />

        <Text style={{
          fontSize: 20,
          color: 'red',
          fontWeight: 'bold'
        }}>Nome digitado: { nome }</Text>
        
        <Image
          source = { img }
          style={{width: 400, height: 400}}
        />

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
