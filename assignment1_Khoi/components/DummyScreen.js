// components/DummyScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DummyScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Chức năng này chưa được hỗ trợ</Text>
    </View>
  );
};

export default DummyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    color: '#888',
  },
});
