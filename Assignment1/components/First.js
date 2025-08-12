import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

const appData = [
  {
    id: '1',
    name: 'Windy.com - Dự báo thời tiết',
    category: 'Thời tiết',
    size: '39 MB',
    rating: '4.7',
    image: { uri: 'https://upload.wikimedia.org/wikipedia/commons/0/02/WindyCzesh.jpg' },
  },
  {
    id: '2',
    name: 'TikTok Lite - Tiết kiệm dữ liệu',
    category: 'Xã hội',
    size: '19 MB',
    rating: '4.2',
    image: { uri: 'https://downloadr2.apkmirror.com/wp-content/uploads/2022/12/67/639a375f15770.png' },
  },
  {
    id: '3',
    name: 'VNeID',
    category: 'Năng suất',
    size: '42 MB',
    rating: '4.3',
    image: { uri: 'https://upload.wikimedia.org/wikipedia/vi/thumb/a/ad/VNeID_logo.webp/240px-VNeID_logo.webp.png?20240407064020' },
  },
  {
    id: '4',
    name: 'ChatGPT',
    category: 'Năng suất',
    size: '28 MB',
    rating: '4.6',
    image: { uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ChatGPT-Logo.svg/330px-ChatGPT-Logo.svg.png' },
  },
];

const Kendo = ({ navigation }) => {
  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => {
  if (item.id === '1') {
    navigation.navigate('AppInfo');
  } else if (item.id === '2') {
    navigation.navigate('TiktokLite');
   } 
   else if (item.id === '3'){
    navigation.navigate('VNeID')
  }
}}
    >
      <Text style={styles.index}>{index + 1}</Text>
      <Image source={item.image} style={styles.appIcon} />
      <View style={styles.appInfo}>
        <Text style={styles.appName}>{item.name}</Text>
        <Text style={styles.appDetails}>
          {item.category} · {item.size} · {item.rating}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      
      <View style={styles.filterRow}>
        <TouchableOpacity style={[styles.filterButton, styles.activeButton]}>
          <Text style={styles.filterTextActive}>Miễn phí phổ biến</Text>
        </TouchableOpacity>
        <TouchableOpacity
  style={styles.filterButton}
  onPress={() => navigation.navigate('DanhMuc')}
>
  <Text style={styles.filterText}>Danh mục </Text>
</TouchableOpacity>
      </View>
      <FlatList
        data={appData}
        renderItem={renderItem}  
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 40,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  filterButton: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  activeButton: {
    backgroundColor: '#D6EDFF',
    borderColor: '#3399FF',
  },
  filterText: {
    fontSize: 14,
    color: '#333',
  },
  filterTextActive: {
    fontSize: 14,
    color: '#0066CC',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
  },
  index: {
    fontSize: 18,
    fontWeight: 'bold',
    width: 24,
    textAlign: 'center',
    color: '#333',
  },
  appIcon: {
    width: 48,
    height: 48,
    marginHorizontal: 12,
    borderRadius: 8,
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  appDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default Kendo;
