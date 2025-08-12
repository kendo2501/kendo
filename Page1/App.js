import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ComponentName from './components/First';
import Kendo from './components/Kendo';

export default function App() {
  return (
    <View style={styles.container}>
      {/* <ComponentName/> */}
      <Kendo/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'black'
  },
});
