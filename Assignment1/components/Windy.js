import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
const Windy = () => {
  const appData = {
    name: 'Windy.com - Dự báo thời tiết',
    developer: 'Windyty SE',
    rating: '4.7',
    size: '189 MB',
    age: '3+',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/0/02/WindyCzesh.jpg',
    description:
      `dự báo radar thời tiết, vệ tinh, gió, sóng và bão.
      Không quảng cáo!`,
  };

  return (
    <ScrollView style={styles.container}>
   
      <View style={styles.header}>
        <Image style={styles.icon} source={{ uri: appData.icon }} />
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{appData.name}</Text>
          <Text style={styles.developer}>{appData.developer}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>{appData.rating}</Text>
        <Text style={styles.infoText}>{appData.size}</Text>
        <Text style={styles.infoText}>{appData.age}</Text>
      </View>

      <Text style={styles.sectionTitle}>Về trò chơi này</Text>
      <Text style={styles.description}>{appData.description}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    padding: 16, 
    backgroundColor: '#fff' 
  },
  header: { flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 40 
  },
  icon: { width: 60, 
    height: 60, 
    borderRadius: 12 
  },
  titleContainer: { marginLeft: 12, 
    flex: 1 
  },
  title: { fontSize: 20, 
    fontWeight: 'bold' 
  },
  developer: { 
    color: '#2962FF', 
    fontSize: 14, 
    marginTop: 2 
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingHorizontal: 8,
  },
  infoText: { fontSize: 14, color: '#333' },
 
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: '#444',
    marginTop: 8,
    lineHeight: 20,
  },
});

export default Windy;
