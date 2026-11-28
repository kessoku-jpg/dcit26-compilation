import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';

export default function Home({ navigation }) {
  const [products] = useState([
    {
      title: 'Wireless Noise-Canceling Headphones',
      rating: '4.8/5',
      description:
        'Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery life.',
      
    },
    {
      title: 'Mechanical Keyboard (75% RGB)',
      rating: '4.7/5',
      description:
        'Compact mechanical keyboard featuring hot-swappable tactile switches and customizable backlighting.',
      
    },
    {
      title: 'Smart Fitness Watch',
      rating: '4.6/5',
      description:
        'Water-resistant smartwatch with heart-rate tracking, built-in GPS, and sleep monitoring.',
      
    },
    {
      title: 'Ergonomic Wireless Mouse',
      rating: '4.9/5',
      description:
        'Lightweight rechargeable mouse with adjustable DPI settings and quiet click switches.',
      
    },
    {
      title: '20,000mAh Fast-Charging Power Bank',
      rating: '4.5/5',
      description:
        'Portable dual USB-C power bank with 65W fast output for phones, tablets, and laptops.',
      
    },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemBox}
            onPress={() => navigation.navigate('Product', item)}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  itemBox: {
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#555',
    backgroundColor: '#fff',
  },
  itemText: {
    fontSize: 16,
    color: '#222',
  },
});