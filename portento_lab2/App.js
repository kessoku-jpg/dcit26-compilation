import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Profile</Text>

      <Text style={styles.title}>Name:</Text>

      <Text style={styles.paragraph}>Alexander C. Portento</Text>

      <Text style={styles.title}>Age:</Text>

      <Text style={styles.paragraph}>21</Text>

      <Text style={styles.title}>Course/Year/Section:</Text>

      <Text style={styles.paragraph}>BSCS 3 - 5</Text>

      <Text style={styles.title}>About Me:</Text>

      <Text style={styles.paragraph}>
        A quick brown fox jumps over a lazy dog
      </Text>

      <Text style={styles.title}>Achievements:</Text>

      <Text style={styles.paragraph}>
        - President's Lister (2025) {"\n"}
        - Hackaton 1st Place (2025) {"\n"}
        - University President
      </Text>

      <Text style={styles.title}>Skills:</Text>

      <Text style={styles.paragraph}>
        - Java
        {"\n"}
        - Python
        {"\n"}
        - HTML
        {"\n"}
        - CSS
        {"\n"}
        - JavaScript
        {"\n"}
        - MySQL
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',

    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    marginBottom: 10,
    fontSize: 18,
    textAlign: 'left',
  },
  header: {
    paddingTop: 30,
    margin: 24,
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'left',
  },
});
