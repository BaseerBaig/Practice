import { StyleSheet, Dimensions } from "react-native";

// export default StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   text: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
// });
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({

    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#dce7f3",
  },
  card: {
    width: width * 0.85,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  rememberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  rememberText: {
    fontSize: 14,
    color: "#333",
  },
  forgotText: {
    fontSize: 14,
    color: "#ff4081",
  },
  button: {
    backgroundColor: "#ff4081",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  orText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#666",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  socialBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
    backgroundColor: "#fff",
  },
  switchText: {
    textAlign: "center",
    color: "#555",
    marginTop: 10,
  },

});