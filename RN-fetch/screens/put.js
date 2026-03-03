import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const Put = ({ navigation }) => {

    //PUT method is used to update an existing data on the server

    const [id, setId] = useState('')
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [response, setResponse] = useState(null)

    const handlePut = () => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: id,
                title: title,
                body: body,
                userId: 1,
            })
        })

            .then((response) => response.json())
            .then((json) => {
                setResponse(json)
                setId('')
                setTitle('')
                setBody('')

            })
            .catch((error) => {
                console.error('Error :', error)
            })
    }
    return (
        <View style={styles.container}>
            <Text>ID:</Text>
            <TextInput
                style={styles.input}
                value={id}
                onChangeText={setId}
            />
            <Text>Title:</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
            />
            <Text>Body:</Text>
            <TextInput
                style={styles.input}
                value={body}
                onChangeText={setBody}
            />
            <Button title="Update Data" onPress={handlePut} />
            <View style={styles.btn}>
            <Button title='Go to home' onPress={()=> navigation.navigate('HOME')}/>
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
export default Put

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
    btn: {
        paddingTop: 15
    }
});
