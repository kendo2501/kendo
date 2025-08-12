import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [diemHocLuc, setDiemHocLuc] = useState('');
  const [diemCong, setDiemCong] = useState('');
  const [selectedDoiTuong, setSelectedDoiTuong] = useState('Không có');
  const [selectedKhuVuc, setSelectedKhuVuc] = useState('KV3');
  const [diemUuTien, setDiemUuTien] = useState(null);
  const [loading, setLoading] = useState(false);

  const doiTuongOptions = ['Không có', 'UT1', 'UT2'];
  const khuVucOptions = ['KV1', 'KV2‑NT', 'KV2', 'KV3'];

  const tinhDiemUuTien = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://192.168.10.4:5555/api/tinh-diem-uu-tien', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diemHocLuc,
          diemCong,
          doiTuongNhom: selectedDoiTuong,
          khuVucMa: selectedKhuVuc,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setDiemUuTien(data.diemUuTien);
      } else {
        setDiemUuTien(null);
        alert(data.error || 'Lỗi tính điểm.');
      }
    } catch (error) {
      alert('Không kết nối được đến server.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Tính Điểm Ưu Tiên (Thang 100)</Text>

      <Text style={styles.label}>Điểm học lực (thang 100):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Nhập điểm học lực"
        value={diemHocLuc}
        onChangeText={setDiemHocLuc}
      />

      <Text style={styles.label}>Điểm chứng chỉ (quốc tế):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Nhập điểm chứng chỉ"
        value={diemCong}
        onChangeText={setDiemCong}
      />

      <Text style={styles.label}>Đối tượng ưu tiên:</Text>
      <Picker
        selectedValue={selectedDoiTuong}
        onValueChange={(itemValue) => setSelectedDoiTuong(itemValue)}
        style={styles.picker}
      >
        {doiTuongOptions.map((item, index) => (
          <Picker.Item key={index} label={item} value={item} />
        ))}
      </Picker>

      <Text style={styles.label}>Khu vực:</Text>
      <Picker
        selectedValue={selectedKhuVuc}
        onValueChange={(itemValue) => setSelectedKhuVuc(itemValue)}
        style={styles.picker}
      >
        {khuVucOptions.map((item, index) => (
          <Picker.Item key={index} label={item} value={item} />
        ))}
      </Picker>

      <Text style={styles.label}>Kết quả:</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" />
      ) : (
        <Text style={styles.result}>
          Điểm ưu tiên (thang 100):{' '}
          <Text style={{ fontWeight: 'bold', color: '#007AFF' }}>
            {diemUuTien !== null ? diemUuTien : 'Chưa có'}
          </Text>
        </Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Text style={styles.button} onPress={tinhDiemUuTien}>
          TÍNH TOÁN
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#F8F8FF',
    flexGrow: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginTop: 15,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'white',
    marginTop: 5,
  },
  picker: {
    marginTop: 5,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  result: {
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
  },
  button: {
    textAlign: 'center',
    backgroundColor: '#007AFF',
    color: 'white',
    padding: 12,
    borderRadius: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
