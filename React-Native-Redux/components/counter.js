import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement } from './counterSlice';

const Counter = () => {
    const dispatch = useDispatch();
    const count = useSelector(state => state.counter.value);

    return (
        <View style={styles.container}>
            <Text style={styles.count}>{count}</Text>
            <View style={styles.btnContainer}>
                <View style={styles.buttonWrapper}>
                    <Button title='Increment' onPress={() => dispatch(increment())} />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button title='Decrement' onPress={() => dispatch(decrement())} />
                </View>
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
    count: {
        fontSize: 32,
        marginBottom: 20,
    },
    btnContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    buttonWrapper: {
        marginHorizontal: 10,
    },
});

export default Counter;
