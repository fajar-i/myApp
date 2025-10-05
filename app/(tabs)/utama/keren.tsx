import { router } from 'expo-router';
import { useState } from 'react';
import { View, Text, StyleSheet, Image, Button } from 'react-native';
import { ScrollView, TextInput } from 'react-native-gesture-handler';

export default function HomeScreen() {
  const [inputPanjang, setInputPanjang] = useState('');
  const [inputLebar, setInputLebar] = useState('');
  const [inputLuas, setInputLuas] = useState<number | string | null>(null);
  const handlepress = () => {
    setInputLuas(Number(inputLebar) * Number(inputPanjang));
  }
  const handleInputChangePanjang = (text: string) => {
    setInputPanjang(text);
    handlepress();
  };
  const handleInputChangeLebar = (text: string) => {
    setInputLebar(text);
    handlepress();
  };

  return (
    <ScrollView>
      <View style={styles.centeredBox}>
        {/* <Image source={{ uri: 'https://avatars.githubusercontent.com/u/68165621?v=4' }} style={{ width: 1500, height: 1500 }} ></Image> */}
        {/* <Image source={require('@/assets/images/partial-react-logo.png')}style={{ width: 50, height: 50 }}></Image> */}

        <Button
          title='Beri saya tekanan'
          onPress={()=>router.navigate('/utama/keren')}
          color='#026d9bff'

        />
        <Text style={styles.text}>Hasil Luas:</Text>
        <Text style={styles.text}>{inputPanjang} x {inputLebar} = {inputLuas}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  text: {
    width: 300,
    textAlign: 'justify',
    fontSize: 16,
    color: '#ffffffff',
    margin: 20,
  },
  input: {
    borderWidth: 1,
    padding: 20,
    borderColor: 'white',
    color: '#ffffffff',
    fontSize: 20,
    height: 60,
    width: 300,
    marginBottom: 20
  },
  centeredBox: {
    alignItems: 'center',
    borderRadius: 8,
  },
});
