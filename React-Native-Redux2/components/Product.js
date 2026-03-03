import React from 'react';
import { StyleSheet, Text, View, Image, Button } from 'react-native';
import { addToCart } from './redux/action';
import { useDispatch } from 'react-redux';

export default function Product(props) {
    const item = props.item
    const dispatch = useDispatch()

    const handleAddToCart = (item) =>{
        dispatch(addToCart(item))
    }
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{item.name}</Text>
            <Text style={styles.text}>{item.color}</Text>
            <Text style={styles.text}>{item.price}</Text>
            <Image style={styles.img} source={{ uri: item.image }} />
            <Button title="Add to cart" onPress={()=> handleAddToCart(item)}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'black',
        padding: 10
    },
    text: {
        fontSize: 20
    },
    img: {
        width: 100,
        height: 100
    }
});
