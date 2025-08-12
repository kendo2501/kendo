import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import TagManagementView from './components/TagManagementView';
import {store} from './redux/store';
import { Provider } from 'react-redux';


export default function App() {
  return (
    <Provider store={store}>
      <TagManagementView />
    </Provider>
  );
}

