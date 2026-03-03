import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const Post = ({ navigation }) => {

    // POST method is used to send data to the server to create new resources

    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [response, setResponse] = useState(null)

    const handlePost = () => {
        fetch('https://jsonplaceholder.typicode.com/posts', {

            method: 'POST', // it specifies which http method is being used 
            headers: {  // it is used to set the header (title) for our request

                'Content-Type': 'application/json', // it specifies that the data being sent is is in json format
            },
            body: JSON.stringify({  // body contains the data that we want to send to the server
                // stringify converts the javascript object into JSON string
                title: title,
                body: body,
                userId: 1,
            })
        })
            .then((response) => response.json())
            .then((json) => {
                setResponse(json)
                setTitle('')
                setBody('')
            })
            .catch((error) => {
                console.error('Error:', error);
            })
    }

    return (
        <View style={styles.container}>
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
            <Button title="Post Data" onPress={handlePost} />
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
export default Post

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
})
