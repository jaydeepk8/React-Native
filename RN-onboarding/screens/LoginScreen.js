import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const LoginScreen = ({ navigation }) => {
    const [isSignUp, setIsSignUp] = useState(false); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [errorMessage, setErrorMessage] = useState('');  

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (user) {
                navigation.replace('Home');
            }
        });

        return unsubscribe;
    }, []);

    const handleLogin = async () => {
        setErrorMessage(''); 
        try {
            await signInWithEmailAndPassword(auth, email, password);
            
            // if user enters wrong credentials, display error message
        } catch (error) {
            console.log(error.code);   
            console.log(error.message); 
    
            let message = 'Failed to login. Please try again.';  
    
            switch (error.code) {
                case 'auth/wrong-password':
                case 'auth/user-not-found':
                    message = 'Incorrect email or password.';
                    break;

                case 'auth/invalid-email':
                    message = 'Invalid email format.';
                    break;
        
                case 'auth/network-request-failed':
                    message = 'Network error. Please check your internet connection.';
                    break;

                case 'auth/invalid-credential':  
                    message = 'Invalid email or password. Please try again.';
                    break;
                    
                
                default:
                    message = `Error: ${error.code} - ${error.message}`;  
                    break;
            }
    
            setErrorMessage(message);  
        }
    };
    
    const handleSignUp = async () => {
        try {
            await createUserWithEmailAndPassword(auth, email, password);
           
            if (auth.currentUser) {
                await auth.currentUser.updateProfile({ displayName: name });
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <LinearGradient
            colors={['#1B2B5D', '#3A599C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.container}
        >
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'android' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'android' ? 64 : 0}
            >
                <View style={styles.container}>
                    <View style={styles.loginView}>
                        <Image style={styles.img} source={require('../assets/images/login.png')} />
                        {isSignUp ? (
                            <>
                                <Text style={styles.signup}>Sign Up</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter Name"
                                    value={name}
                                    onChangeText={setName}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter Email"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter Password"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                                <TouchableOpacity style={styles.button} onPress={handleSignUp}>
                                    <Text style={styles.buttonText}>Sign Up</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setIsSignUp(false)} style={styles.toggleText}>
                                    <Text style={styles.toggleText}>
                                        Already have an account? <Text style={styles.link}>Login</Text>
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <>
                                <Text style={styles.signup}>Login</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter Email"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter Password"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                                {errorMessage ? ( 
                                    <Text style={styles.errorText}>{errorMessage}</Text>
                                ) : null}
                                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                                    <Text style={styles.buttonText}>Login</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setIsSignUp(true)} style={styles.toggleText}>
                                    <Text style={styles.toggleText}>
                                        Don’t have an account? <Text style={styles.link}>Sign Up</Text>
                                    </Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    loginView: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: 50,
    },
    img: {
        height: 200,
        width: 200,
        marginTop: 80,
    },
    signup: {
        fontWeight: 'bold',
        color: 'white',
        fontSize: 30,
        marginTop: 20,
    },
    input: {
        height: 50,
        width: 260,
        marginTop: 10,
        borderRadius: 10,
        backgroundColor: '#E8EAF6',
        paddingHorizontal: 10,
        elevation: 10,
    },
    button: {
        height: 50,
        width: 260,
        marginTop: 25,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3A599C',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    toggleText: {
        color: 'white',
        marginTop: 10,
    },
    link: {
        color: '#E8EAF6',
        fontWeight: 'bold',
    },
    errorText: {
        color: '#E31837',
        marginTop: 10,
        fontSize: 14,
        fontWeight: 'bold'
    },
});
