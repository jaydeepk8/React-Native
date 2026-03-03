import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Get Screen"
          onPress={() => navigation.navigate('GET')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Post Screen"
          onPress={() => navigation.navigate('POST')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Put Screen"
          onPress={() => navigation.navigate('PUT')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Patch Screen"
          onPress={() => navigation.navigate('PATCH')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Delete Screen"
          onPress={() => navigation.navigate('DELETE')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginVertical: 10, 
  },
});

export default Home;
