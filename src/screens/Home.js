import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet,Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/HomeStyles'

const Home = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }
    // Navigate to Details screen and pass username
    navigation.navigate("Details", { user: username });
  };

  return (
    <View style={styles.container}>

       {/* 👇 Added image here */}
      <Image 
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
        style={styles.logo} 
      />
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
{/* git test */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};

export default Home;


