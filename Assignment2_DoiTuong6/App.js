import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HocLucScreen from './component/HocLucScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <HocLucScreen/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});
