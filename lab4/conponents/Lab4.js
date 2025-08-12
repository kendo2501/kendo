import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, ActivityIndicator } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import axios from 'axios';

const StoreListScreen = () => {
  const [stores, setStores] = useState([]);


  useEffect(() => {
    axios.get('http://10.106.41.195:5555/api/store')
      .then(response => {
        setStores(response.data);
      })
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.img }} style={styles.logo} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.details}>
          {item.delivery_time} 
          <Entypo name="dot-single" size={10} color="black" /> 
          {item.distance_km} 
          km 
          <Entypo name="dot-single" size={10} color="black" /> 
          <AntDesign name="star" size={14} color="#FFFF33" /> 
          {item.rating}
          </Text>
        {item.promotion ? <Text style={styles.promo}>
          <FontAwesome5 name="fire" size={14} color="#FF6600" /> 
          {item.promotion}
          </Text> : null}
        {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
      </View>
    </View>
  );


  return (
    <View style={styles.container}>
      <Text style={styles.header}>Siêu thị online</Text>
      <FlatList
        data={stores}
        renderItem={renderItem}
        
      />
    </View>
  );
};

export default StoreListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    marginBottom: 10,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  note: {
    color: '#888',
    fontSize: 12,
  },
});
