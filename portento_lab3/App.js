import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
} from 'react-native';

export default function App() {
  
  const [enteredItemText, setEnteredItemText] = useState('');
  
  const [itemsList, setItemsList] = useState([]);

  
  const itemInputHandler = (enteredText) => {
    setEnteredItemText(enteredText);
  };

  
  const addItemHandler = () => {
    
    if (enteredItemText.trim().length === 0) {
      return;
    }

    
    setItemsList((currentItems) => [
      ...currentItems,
      { id: Math.random().toString(), text: enteredItemText },
    ]);

    
    setEnteredItemText('');
  };

  return (
    <View style={styles.screen}>
      {}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter Item"
          style={styles.textInput}
          onChangeText={itemInputHandler}
          value={enteredItemText}
        />
        <Button title="ADD" onPress={addItemHandler} />
      </View>

      {}
      <FlatList
        data={itemsList}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemText}>{itemData.item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 30,
    backgroundColor: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    borderColor: '#888',
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 10,
    borderRadius: 2,
  },
  listItem: {
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#808080', 
    borderColor: '#333333',
    borderWidth: 1,
    borderRadius: 2,
    
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  listItemText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '500',
  },
});