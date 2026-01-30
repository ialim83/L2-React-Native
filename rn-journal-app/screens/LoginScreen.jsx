import React from "react";
import {
  SafeAreaView,
  View,
  StyleSheet,
  TextInput,
  Text,
  TouchableOpacity,
} from "react-native";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onPressSignUp = () => {
    navigation.navigate("Signup");
    console.log("first");
  };

  return (
    <SafeAreaView>
      <View style={{ padding: 16 }}>
        <TextInput
          style={styles.input}
          onChangeText={setEmail}
          value={email}
          placeholder="Email"
        />
        <TextInput
          style={styles.input}
          onChangeText={setPassword}
          value={password}
          placeholder="password"
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={{ color: "white" }}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onPressSignUp} style={styles.button}>
          <Text style={{ color: "white" }}>Go to Sign up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  button: {
    backgroundColor: "#ff5735",
    padding: 10,
    borderRadius: 2,
    alignItems: "center",
    margin: 10,
  },
});

export default LoginScreen;
