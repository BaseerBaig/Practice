import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { styles } from "../styles/DetailsStyles";


const Details = () => {
  const navigation = useNavigation();
  const [isLogin, setIsLogin] = useState(true); // toggle between Login and SignUp
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{isLogin ? "LOGIN" : "SIGN UP"}</Text>

        {/* Email */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Remember me only in Login */}
        {isLogin && (
          <View style={styles.rememberRow}>
            <TouchableOpacity>
              <Text style={styles.rememberText}>☑ Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Submit button */}
        <TouchableOpacity style={styles.button}
       onPress={() => navigation.navigate("Flatlist")}
>
          <Text style={styles.buttonText}>
            {isLogin ? "LOGIN" : "SIGN UP"}
          </Text>
        </TouchableOpacity>

        {/* OR divider */}
        <Text style={styles.orText}>OR</Text>

        {/* Social buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={{ color: "#DB4437" }}>G</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={{ color: "#3b5998" }}>f</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={{ color: "#0A66C2" }}>in</Text>
          </TouchableOpacity>
        </View>

        {/* Toggle between Login & Signup */}
        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.switchText}>
            {isLogin
              ? "Need an account? SIGN UP"
              : "Already a user? LOGIN"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Details;


