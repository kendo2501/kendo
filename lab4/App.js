import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Lab4 from './conponents/Lab4';
import SignInScreen from './conponents/SignIn';

export default function App() {
  return (
    <View style={styles.container}>
     {/* <Lab4/> */}
     <SignInScreen/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});
