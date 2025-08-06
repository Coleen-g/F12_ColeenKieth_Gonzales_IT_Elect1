import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const hello = (val) => "Hello " + val;
  
  const renderApp = () => "Welcome";
  const renderLogin = () => "Please Log in";
  let authenticated = true;
  
  
  return (
    <View style={styles.container}>
      <Text>COLEEN KIETH GONZALES</Text>
      <Text>{hello("world")}</Text>
      <Text>{authenticated? renderApp():renderLogin()}</Text>
      <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
