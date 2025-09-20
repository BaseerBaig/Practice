import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import '../styles/PostAPIStyles';
import { styles } from "../styles/PostAPIStyles";

const PostAPI = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState(""); 

  const handlePost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        body: body,
        userId: 10, // required by API
      }),
    })
      .then((response) => response.json())
      .then((json) => {
        console.log("Response:", json);
        Alert.alert("Post Created!", `ID: ${json.id}`);
      })
      .catch((error) => {
        console.error(error);
        Alert.alert("Error", "Something went wrong!");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Post</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Enter Body"
        value={body}
        onChangeText={setBody}
        multiline
      />

      <Button title="Submit Post" onPress={handlePost} />
    </View>
  );
};

export default PostAPI;
