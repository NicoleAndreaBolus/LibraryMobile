import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { bookData } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.success}> Book Entry Added Successfully!</Text>
      <Text style={styles.details}>Title: {bookData.title}</Text>
      <Text style={styles.details}>Author: {bookData.author}</Text>
      <Text style={styles.details}>ISBN: {bookData.isbn}</Text>
      <Text style={styles.details}>Published: {bookData.published_date}</Text>
      <Text style={styles.details}>Genre: {bookData.genre}</Text>

      <View style={styles.button}>
        <Button title="Go Back" onPress={() => navigation.goBack()} color="#06802eff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  success: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 15,
  },
  details: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  button: {
    marginTop: 20,
    width: 200,
  },
});