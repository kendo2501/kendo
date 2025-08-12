import React from 'react';
import { Text, View, StyleSheet, FlatList, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const HeaderComponent = () => (
  <View>
    <Text style={styles.titleCourses}>Expo Go</Text>
  </View>
);

const ItemComponent = ({ item }) => (
  <View style={styles.itemContainer}>
    <View style={styles.imgCourseContainer}>
      <Image source={item.image} style={styles.imgCourse} />
    </View>
    <View style={styles.courseDetailContainer}>
      <Text style={styles.itemName}>{item.name}</Text>

    </View>
          <Ionicons name="chevron-forward-outline" size={24} color="white" />
  </View>
);

const iterm = [
  {
    id: 1,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 2,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 3,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 4,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 5,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 6,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 7,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 8,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 9,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 10,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 11,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 12,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  {
    id: 13,
    image: require('../assets/icon.png'),
    name: 'my-app',
  },
  
];

const Kendo = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={iterm}
        ListHeaderComponent={HeaderComponent}
        renderItem={({ item }) => <ItemComponent item={item} />}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
    },
  titleCourses: { 
    fontSize: 24, 
    color: '#fff', 
    padding: 16 
    },
  itemContainer: { 
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row', 
    padding: 16, 
    borderBottomWidth: 1, 
    borderColor: '#444' 
    },
  imgCourseContainer: { 
    marginRight: 10 
    },
  imgCourse: { 
    width: 50, 
    height: 50, 
    resizeMode: 'contain' 
    },
  courseDetailContainer: { 
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    },
  itemName: { 
    fontSize: 18, 
    color: '#fff' 
    },
  itemPrice: { 
    color: '#aaa' 
    },
  itemRating: { 
    color: 'gold' 
    },
});

export default Kendo;
