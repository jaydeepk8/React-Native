import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import * as Notifications from 'expo-notifications'

Notifications.setNotificationHandler({
  handleNotification: async () => {
    return{
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowAlert: true
    }
  }
})

export default function App() {

  function RNNotifications(){
    Notifications.scheduleNotificationAsync({
      content:{
        title: 'Payment Successful !',
        body: 'Your payment for React Native Course 2024 is successful. Happy Learning !',
        data: {userName: 'Jay'}
      },
      trigger:{
        seconds: 2
      }
    })
  }

  function FlutterNotifications(){
    Notifications.scheduleNotificationAsync({
      content:{
        title: 'Payment Successful !',
        body: 'Your payment for Flutter Course 2024 is successful. Happy Learning !',
        data: {userName: 'Jay'}
      },
      trigger:{
        seconds: 2
      }
    })
  }

  return (
    <View style={styles.container}>

      <View style={styles.innerContainer}>
        <Text style={styles.title}>React Native Course 2024</Text>
        <Text style={styles.price}>₹ 1200</Text>
        <Text style={styles.info}>52 hours on-demand video</Text>
        <Text style={styles.info}>20 coding exercises</Text>
        <Text style={styles.info}>Certificate of completion</Text>
        <View style={styles.btn}>
          <Button title='Buy now' onPress={RNNotifications}/>
        </View>
      </View>

      <View style={styles.innerContainer}>
        <Text style={styles.title}>Flutter Course 2024</Text>
        <Text style={styles.price}>₹ 1050</Text>
        <Text style={styles.info}>48 hours on-demand video</Text>
        <Text style={styles.info}>32 coding exercises</Text>
        <Text style={styles.info}>Certificate of completion</Text>
        <View style={styles.btn}>
          <Button title='Buy now' onPress={FlutterNotifications}/>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    height: 210,
    width: 300,
    borderRadius: 15,
    backgroundColor: 'white',
    elevation: 5,
    alignContent: 'center',
    alignItems: 'center',
    marginTop: 30
  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 25
  },
  price: {
    fontWeight: 'bold',
    fontSize: 18
  },
  info: {
    fontSize: 13,
    color: 'gray',
    marginTop: 8
  },
  btn:{
    marginTop: 10
  },
});
