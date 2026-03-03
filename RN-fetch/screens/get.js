import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const Get = ({navigation}) => {

    //GET method - it is used to get the data from any server without any modification of it

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/1') // used to make network requests
            .then((response) => response.json()) // processes the response form fetch call
            .then((json) => { // handles the parsed JSON data.
                setData(json);
                setLoading(false);
            })
            .catch((err) => { // error handling if the data failed to display
                setError(err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <View style={styles.container}>
                <Text>Loading...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <Text>Error: {error.message}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text>Title: {data.title}</Text>
            <Text>Body: {data.body}</Text>
            <View style={styles.btn}>
                <Button title='Go to home' onPress={()=> navigation.navigate('HOME')}/>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btn:{
        paddingTop: 20
    },
});
export default Get
