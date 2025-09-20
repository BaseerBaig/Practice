import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    padding: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
  },

  button: {
  backgroundColor: "#ff4081",
  padding: 15,
  borderRadius: 8,
  alignItems: "center",
  position: "absolute",
  bottom: 180,   // move up from bottom
  left: 20,
  right: 20,
},

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
