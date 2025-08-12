import React from 'react';
import { Text, View, Image, StyleSheet, FlatList } from 'react-native';

const AppData = [
  {
    name: 'VNeID',
    category: 'Năng suất',
    size: '42 MB',
    rating: '4.3',
    image: {
      uri: 'https://upload.wikimedia.org/wikipedia/vi/thumb/a/ad/VNeID_logo.webp/240px-VNeID_logo.webp.png?20240407064020',
    },
  },
];

const renderItem = ({ item, index }) => (
  <View style={styles.itemContainer}>
    <Text style={styles.index}>{index + 1}</Text>
    <Image source={item.image} style={styles.appIcon} />
    <View style={styles.appInfo}>
      <Text style={styles.appName}>{item.name}</Text>
      <Text style={styles.appDetails}>
        {item.category} · {item.size} · {item.rating}
      </Text>
    </View>
  </View>
);

const VNeID = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={AppData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  index: {
    fontSize: 16,
    marginRight: 8,
  },
  appIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  appDetails: {
    color: '#777',
    fontSize: 14,
  },
});

export default VNeID;
