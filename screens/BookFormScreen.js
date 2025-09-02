import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function BookFormScreen({ navigation }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    isbn: '',
    published_date: '',
    genre: '',
  });

  // Handle input changes
  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  // Submit form -> navigate to confirmation screen
  const handleSubmit = () => {
    navigation.navigate('Confirmation', { bookData: form });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Enter Book Details</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Book Title"
        onChangeText={(val) => handleChange('title', val)}
      />

      <Text style={styles.label}>Author</Text>
      <TextInput
        style={styles.input}
        placeholder="Author Name"
        onChangeText={(val) => handleChange('author', val)}
      />

      <Text style={styles.label}>ISBN</Text>
      <TextInput
        style={styles.input}
        placeholder="ISBN Number"
        onChangeText={(val) => handleChange('isbn', val)}
      />

      <Text style={styles.label}>Published Date</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        onChangeText={(val) => handleChange('published_date', val)}
      />

      <Text style={styles.label}>Genre</Text>
      <TextInput
        style={styles.input}
        placeholder="Genre"
        onChangeText={(val) => handleChange('genre', val)}
      />

      <View style={styles.button}>
        <Button title="Submit Entry" onPress={handleSubmit} color="#4c53afff" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 5,
    borderRadius: 5,
  },
  button: {
    marginTop: 20,
  },
});
