import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const Delete = ({navigation}) => {


    const [id, setId] = useState('')
    const [response, setResponse] = useState(null)

    const handleDelete = () => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'DELETE',
        })
            .then((response) => {
                if (response.ok) {
                    setResponse({ message: `Resource with ID ${id} deleted.` });
                } else {
                    setResponse({ message: `Failed to delete resource with ID ${id}.` });
                }
                setId('');
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    };

    return (
        <View style={styles.container}>
            <Text>ID to Delete:</Text>
            <TextInput
                style={styles.input}
                value={id}
                onChangeText={setId}
                keyboardType='numeric'
            />
            <Button title="Delete Data" onPress={handleDelete} />

            <View style={styles.btn}>
                <Button title='Go to home' onPress={() => navigation.navigate('HOME')} />
            </View>
            {response && (
                <View style={styles.response}>
                    <Text>Response:</Text>
                    <Text>{response.message}</Text>
                </View>
            )}
        </View>
    );
}
export default Delete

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
