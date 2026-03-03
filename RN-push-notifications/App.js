import { useEffect } from 'react';
import { StyleSheet, View, Button, Alert, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// this defines how notifications should be handled by the device 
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

  useEffect(() => {

    async function configurePushNotifications() {
      const {status} = await Notifications.getPermissionsAsync()
      let finalStatus = status
  
      if(finalStatus !== 'granted') {
        const {status} = await Notifications.requestPermissionsAsync()
        finalStatus = status
      }
      if(finalStatus !== 'granted') {
        Alert.alert('Permission required', 'It requires your permission')
        return;
      }
      const pushTokenData = await Notifications.getExpoPushTokenAsync()
        console.log(pushTokenData)

        if(Platform.OS === 'android') {
          Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.DEFAULT
          })
        }

    }
    configurePushNotifications()
  },[])


  useEffect(() => {
    // give the information of the notification when it is received
    const subscription1 = Notifications.addNotificationReceivedListener((notification)=> {
      console.log(notification)
    })

    // give the information of the notification when we tap on it
    const subscription2 = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log(response)
    })

    return () =>{
      subscription1.remove()
      subscription2.remove()
    }
  },[])

  function scheduleNotificationHandler(){
    // use to schedule our notification that can be triggered in future
    Notifications.scheduleNotificationAsync({
      content:{
        title: 'Local Notification', // title of the notification
        body: 'This is a Local Notification', // body or content of the notification
        data: { userName: 'Jay' }
      },
      // it is used to when to display the notification
      trigger:{
        seconds: 5 // the notification will be displayed after 5 seconds
      }
    })
  }

  function sendPushNotification() {
    fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        'Content-Type' : 'application/json'
      },
      body: JSON.stringify({
        to: 'ExponentPushToken[rydL0OEQ7wacHb5Z3tRk3y]',
        title: 'Push Notification',
        body: 'This is a push notificaition'
      })
    })
  }

  return (
    <View style={styles.container}>
      <Button title='Schedule notification' onPress={scheduleNotificationHandler}/>
      <Button title='Send push notifications' onPress={sendPushNotification}/>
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
});
