import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();


function HomeScreen({ navigation, route }) {
  const userId = 1
  const dummyObject = {
    name: "Karim",
    age:40
  }
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <TouchableOpacity onPress={() => {
        navigation.navigate('Detail', {
          userId,
          dummyObject,
        })
      }}>
        <Text>Go to Detail</Text>
      </TouchableOpacity>
    </View>
  );
}
function ProfileScreen({ navigation, route }) {
  
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Screen</Text>
    </View>
  );
}

function DetailScreen({ navigation, route }) {
  // const id = route.params.userId 
  const {userId, dummyObject} = route.params 
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Detail Screen</Text>
      <Text>{userId}</Text>
      <Text>{dummyObject.name}</Text>
    </View>
  );
}

// const Stack = createNativeStackNavigator();

// const Logo = () => {
//   return (
//     <View style={{
//       flexDirection: "row",
//       gap: 20,
//       alignItems: "center"
//     }}
//     >
//       <Text>Detail</Text>
//       <Image source={require("./assets/favicon.png")} />
//     </View>
//   )
// }

/*
Example of stack navigation
export default function App() {
  return (
   <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
            headerStyle: { backgroundColor: "orange" },
            headerTintColor: "white",
            headerTitleStyle: { fontWeight: "bold", fontSize: 30, },
            headerTitleAlign: "center",
          }}
        initialRouteName='Home'
      >
        <Stack.Screen
          options={{
            headerTitleStyle: {
              fontSize: 50
            }
          }}
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          options={{
            headerTitle:()=> <Logo/>,
            headerTitleStyle: {
            fontSize:50
          }
          }}
          name="Detail"
          component={DetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
*/

// Example of Drawer navigation
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
        />
        <Drawer.Screen
          name="Detail"
          component={DetailScreen}
        />
        <Drawer.Screen
          name="Profile"
          component={ProfileScreen}
        />

    </Drawer.Navigator>
    </NavigationContainer>
   
  );
}


/*
// Example Tab navigation
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />
        <Tab.Screen
          name="Detail"
          component={DetailScreen}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />

    </Tab.Navigator>
    </NavigationContainer>
   
  );
}
*/

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
