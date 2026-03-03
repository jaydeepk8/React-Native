import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, ScrollView } from 'react-native';
import Header from './components/Header';
import Product from './components/Product';

export default function App() {
  const products = [
    {
      name: 'Samsung',
      color: 'white',
      price: 30000,
      image: 'https://static.vecteezy.com/system/resources/previews/007/873/184/non_2x/mobile-phone-icon-logo-illustration-suitable-for-web-design-logo-application-free-vector.jpg'
    },
    {
      name: 'OnePlus',
      color: 'black',
      price: 40000,
      image: 'https://static.vecteezy.com/system/resources/previews/007/873/184/non_2x/mobile-phone-icon-logo-illustration-suitable-for-web-design-logo-application-free-vector.jpg'
    },
    {
      name: 'iPhone',
      color: 'purple',
      price: 80000,
      image: 'https://static.vecteezy.com/system/resources/previews/007/873/184/non_2x/mobile-phone-icon-logo-illustration-suitable-for-web-design-logo-application-free-vector.jpg'
    },
  ];

  return (
    <View style={styles.container}>
      <Header/>
      <ScrollView>
        {products.map((item, index) => (
          <Product key={index} item={item} />
        ))}
      </ScrollView>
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
