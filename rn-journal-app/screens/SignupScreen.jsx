import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  StyleSheet,
  TextInput,
  Text,
  Alert,
  TouchableOpacity,
} from "react-native";
import { firebase } from "@react-native-firebase/auth";

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onPressSignUp = async () => {
    if (email && password) {
      // call Sign up
      try {
        const userCredential = await firebase
          .auth()
          .createUserWithEmailAndPassword(email, password);
        console.log(userCredential);
      } catch (error) {
        console.log(error);
        Alert.alert(error.message);
      }
    } else {
      Alert.alert("Please Fill up the form");
    }
  };

  return (
    <SafeAreaView>
      <View style={{ padding: 16 }}>
        <TextInput
          onChangeText={(text) => {
            setEmail(text);
          }}
          style={styles.input}
          placeholder="Email"
        />
        <TextInput
          onChangeText={(text) => {
            setPassword(text);
          }}
          style={styles.input}
          placeholder="password"
          secureTextEntry={true}
        />
        <TouchableOpacity onPress={onPressSignUp} style={styles.button}>
          <Text style={{ color: "white" }}>Register</Text>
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

export default SignupScreen;
