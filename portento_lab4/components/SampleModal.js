
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Modal,
  Button,
  StyleSheet
} from 'react-native';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>

        <Image
          source={require('../assets/catto.jpg')}
          style={styles.image}
        />

        <ScrollView style={styles.scrollView}>
          <Text style={styles.text}>
            Bawat ngiti
            Bawat luha
            Bawat gising
            Bawat pikit
            Bawat hangin na tinatanggap
            Bawat buga
            At habang ika'y yinayakap nang maigi
            Binubulong ang dalangin 'wag sana maglaho sa hangin

            {'\n\n'}

            Ang bawat piyesa na bumubuo sa'yo
            Bawat piyesang nawa'y mapasaakin
            Habang-buhay

            {'\n\n'}

            Dito ka na lang habambuhay
            Dito ka na lang habambuhay
            Dito ka na lang habambuhay
            Habang-buhay
            {'\n\n'}
            O ang init ng iyong balat
            At bawat sinulid ng iyong buhok
            Dumadaan ang ilaw sa mga bulsa't dumarating sa akin
            At habang ika'y niyayakap nang maigi
            Binubulong ang dalangin 'wag sana maglaho sa hangin
            {'\n\n'}
            Ang bawat piyesa na bumubuo sa'yo
            Bawat piyesang nawa'y mapasaakin
            Habambuhay
            {'\n\n'}
            Dito ka na lang habambuhay
            Dito ka na lang habambuhay
            Dito ka na lang habambuhay
            Habambuhay
            {'\n\n'}
            'Wag kang bibitaw
            'Wag kang mawawala
            O aking dinadala ang bawat piyesa ng Ikaw
            {'\n\n'}
            Ano'ng gagawin kung wala ka?
            Ano'ng gagawin kung wala ka?
            Ano'ng gagawin kung wala ka?
            Kung wala ka?
            {'\n\n'}
            Dito ka na lang habang-buhay
            Dito ka na lang habang-buhay
            Dito ka na lang habang-buhay
            Habang-buhay
            Habang-buhay
            Habang-buhay
            Habang-buhay

          </Text>
        </ScrollView>

        <View style={styles.closeButton}>
          <Button title="CLOSE" color="red" onPress={onClose} />
        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: 10,
    marginBottom: 10,
  },
  scrollView: {
    flex: 1,
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#222',
    textAlign: 'justify',
    lineHeight: 18,
  },
  closeButton: {
    alignItems: 'center',
    marginBottom: 10,
  },
});
