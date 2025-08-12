import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Header } from 'react-native/Libraries/NewAppScreen';

const componentName = ()=>{
  return(
    <View style={styles.cotainer}>
        <View style={styles.Header}>
            <Text style={styles.headerText}>Giờ Giảng</Text>
        </View>
        <View style={styles.Body}>
            <View style={styles.top}>            
                <View style={styles.infoBox}>
                    <Text style={styles.infoTextTop}>Trần Thị Trương Thi</Text>
                </View>
                <View style={styles.infoRow}></View>
            </View>
            <View style={styles.bot}>
                <View style={styles.infoBox}></View>
                <View style={styles.infoRow}></View>
            </View>
        </View>  
    </View>
);
}

const styles = StyleSheet.create({
    cotainer:{
        flex: 1,
        backgroundColor: '#00FF00',
    },
    Header:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0077cc',
    },
    headerText:{
        marginTop: 10,
        fontSize: 20,
        color: '#FFFFFF',
    },
    Body:{
       flex: 9,
    },
    top:{
        margin: 10,
    },
    bot:{
        margin: 10,
    },
    infoBox:{
        padding: 12,

        backgroundColor: '#ffffff'
    },
    infoRow:{
        padding: 100,
        backgroundColor: '#808080',

    },
});
export default componentName;
