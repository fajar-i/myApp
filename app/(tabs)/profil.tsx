// import { Button, Header } from '@react-navigation/elements';
import { useState } from 'react';
import { Button, Alert, View, Text, StyleSheet, Image } from 'react-native';
import { ScrollView, TextInput } from 'react-native-gesture-handler';

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');

  const handleInputChange = (text: string) => {
    setInputText(text);
  };
  const handlepress = () => {
    alert(inputText);
    Alert.alert(inputText);
  }


  return (
    <ScrollView>

      <View style={styles.container}>
        <View style={styles.centeredBox}>
          <Text style={styles.header}>2304794</Text>
          <Text style={styles.header}>Fajari Arkan Fadhlurrahman </Text>
          <Image source={require('@/assets/images/gw.jpg')} style={{ width: 400, height: 250, margin: 20 }}></Image>
          <Text style={styles.text}>Halo guys nama saya tertera di atas foto profil saya. saya merupakan manusia biasa dengan dua tangan dan dua kaki. saya mau jadi orang yang hebat dan membuktikan kepada dunia kalau saya juga bisa jadi orang. saya ingin punya hp gaming lalu bermain game di hp gaming yang saya impikan untuk saya beli. saya harap saya punya harapan untuk bisa terus berharap. moto hidup saya adalah "Perspective is more real than reality itself"</Text>
          <Text style={styles.text}>saya tinggal di bandung bersama orang tua saya yaitu ayah dan ibu saya juga sama adek saya juga. lalu ketika saat saya ingin tinggal dan berangkat kuliah dengan lebih mudah maka dari itu saya tinggal di rumah kediaman kakek dan nenek saya dengan nyaman. makanan dan minuan favorit saya haruslah nasi dan air mineral karena rasanya hambar jadi tidak akan bikin kamu keasinan maupun kemanisan dan sehat dan enak dan lezat. hobi saya adalah menikmati waktu luang dengan menidurkan diri pada sebuah bantal atau media yang empuk, hangat dan nyaman sehingga saya bisa relax seharian dan sambil memainkan perangkat digital layaknya gawai maupun laptop untuk menghabiskan waktu</Text>
          <Text style={styles.text}>saat ini saya berkuliah di universitas pendidikan ternama yang negri yaitu universitas pendidikan indonesia yang tempatnya ada banyak tapi jurusan yang saya pilih ini kelasnya ada di kampus utama bumi siliwangi deket lembang deket ledeng deket setiabudi deket gegerkalong deket masjid darut tauhid punya aa gym. saya berkuliah di fakultas matematika dan ilmu pengetahuan alam yang gedungnya ada 3 yaitu gedung a atau jica yang saya sendiri bingung kenapa 4 bangunan tinggi itu terhitung sebagai 1 gedung. lalu ada gedung b dan gedung c yang relatif lebih kecil dari gedung jica (iyalah jica kan udah kaya 4 gedung di satuin). program pendidikan yang sedang saya tempuh adalah pendidikan ilmu komputer</Text>
          <TextInput
            style={styles.input}
            placeholder='masukkan pesan anda'
            onChangeText={handleInputChange}
          ></TextInput>

          <Text style={styles.text}>Pesan yang dimasukkan:</Text>
          <Button
            title='Beri saya tekanan'
            onPress={handlepress}
            color='#026d9bff'
          />
          <Text style={styles.header}>{inputText}</Text>
          <Text style={styles.header}> </Text>
          <Text style={styles.header}> </Text>
          <Text style={styles.header}> </Text>

        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Takes up all available space
    // justifyContent: 'center', // Centers children vertically
    alignItems: 'center', // Centers children horizontally
    // backgroundColor: '#f0f0f0',
  },
  centeredBox: {
    // backgroundColor: '#add8e6',
    // justifyContent: 'center', // Centers text vertically within the box
    alignItems: 'center', // Centers text horizontally within the box
    borderRadius: 8,
  },
  header: {
    color: '#ffffffff',
    fontSize: 25,
  },
  input: {
    borderWidth: 1,
    padding: 20,
    borderColor: 'white',
    color: '#ffffffff',
    fontSize: 20,
    height: 60,
    width: 300,
  },
  text: {
    width: 300,
    textAlign: 'justify',
    fontSize: 16,
    color: '#ffffffff',
    margin: 20,
  },
});
