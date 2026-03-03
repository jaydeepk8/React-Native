import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const Patch = ({ navigation }) => {

    //PATCH is used to do partial modification to the data. it olny updates specified fields

    const [id, setId] = useState('')
    const [title, setTitle] = useState('')
    const [response, setResponse] = useState(null)

    const handlePatch = () => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title,
            })
        })
            .then((response) => response.json())
            .then((json) => {
                setResponse(json)
                setId('')
                setTitle('')
            })
            .catch((error) => {
                console.error('Error : ', error)
            })
    }
    return (
        <View style={styles.container}>
            <Text>ID to Update:</Text>
            <TextInput
                style={styles.input}
                value={id}
                onChangeText={setId}
                keyboardType='numeric'
            />
            <Text>New Title:</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
            />
            <Button title="Update Title" onPress={handlePatch} />
            <View style={styles.btn}>
                <Button title='Go to home' onPress={() => navigation.navigate('HOME')} />
            </View>
            {response && (
                <View style={styles.response}>
                    <Text>Response:</Text>
                    <Text>{JSON.stringify(response, null, 2)}</Text>
                </View>
            )}
        </View>
    );
}
export default Patch

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        paddingHorizontal: 8,
    },
    response: {
        marginTop: 20,
    },
    btn:{
        paddingTop: 15
    }
});
