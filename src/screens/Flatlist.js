import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";   // ✅ import navigation hook
import '../styles/FlatlistStyles'
import { styles } from "../styles/FlatlistStyles";

const DATA = [
  { id: "1", title: "Apple" },
  { id: "2", title: "Banana" },
  { id: "3", title: "Mango" },
  { id: "4", title: "Orange" },
  { id: "5", title: "Pineapple" },

  
];

const FlatlistScreen = () => {
  const navigation = useNavigation();   // ✅ access navigation

  // Function to render each item
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.text}>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Fruit List</Text>

      <FlatList
        data={DATA}                         
        renderItem={renderItem}             
        keyExtractor={(item) => item.id}    
      />

      {/* ✅ Submit button */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate("Getapi")}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FlatlistScreen;

