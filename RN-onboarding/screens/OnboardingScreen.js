import React, { useRef, useEffect } from "react";
import { View, StyleSheet, Text, TouchableOpacity, Image, Animated } from "react-native";
import Onboarding from 'react-native-onboarding-swiper';
import { LinearGradient } from 'expo-linear-gradient';


const NextButton = ({ ...props }) => (
    <TouchableOpacity style={styles.button} {...props}>
        <Text style={styles.buttonText}>Next</Text>
    </TouchableOpacity>
);


const DoneButton = ({ navigation, ...props }) => (
    <TouchableOpacity 
        style={styles.button} 
        {...props} 
        onPress={() => navigation.replace('Login')}
    >
        <Text style={styles.buttonText}>Done</Text>
    </TouchableOpacity>
);

const OnboardingScreen = ({ navigation }) => {
    
    const translateYValue1 = useRef(new Animated.Value(0)).current;
    const translateXValue2 = useRef(new Animated.Value(0)).current;
    const scaleValue3 = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Animation for the first image 
        const animateY = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(translateYValue1, {
                        toValue: -10,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateYValue1, {
                        toValue: 10,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateYValue1, {
                        toValue: 0,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        // Animation for the second image 
        const animateX = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(translateXValue2, {
                        toValue: 20, 
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateXValue2, {
                        toValue: -20, 
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateXValue2, {
                        toValue: 0,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        // Animation for the third image 
        const animateScale = () => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scaleValue3, {
                        toValue: 1.2,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(scaleValue3, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        animateY();
        animateX();
        animateScale();
    }, [translateYValue1, translateXValue2, scaleValue3]);

    return (
        <LinearGradient
            colors={['#1B2B5D', '#3A599C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.container}
        >
            <Onboarding 
                showSkip={false} 
                containerStyles={{ paddingHorizontal: 0 }} 
                NextButtonComponent={NextButton} 
                DoneButtonComponent={(props) => <DoneButton {...props} navigation={navigation} />} 
                bottomBarHighlight={false} 
                bottomBarColor="transparent" 
                bottomBarHeight={60} 
                controlStatusBar={false} 
                pages={[
                    {
                        backgroundColor: 'transparent',
                        title: 'Level Up Your Gaming',
                        subtitle: 'Get all the essentials at the best price',
                        image: (
                            <Animated.Image 
                                style={[styles.img1, { transform: [{ translateY: translateYValue1 }] }]}
                                source={require('../assets/images/controller.png')} 
                            />
                        ),
                    },
                    {
                        backgroundColor: 'transparent',
                        title: 'Find All The Parts',
                        subtitle: 'Get all the parts to build your dream PC',
                        image: (
                            <Animated.Image 
                                style={[styles.img1, { transform: [{ translateX: translateXValue2 }] }]}
                                source={require('../assets/images/keyboard.png')} 
                            />
                        ),
                    },
                    {
                        backgroundColor: 'transparent',
                        title: 'Achieve Higher Goals',
                        subtitle: 'By boosting productivity, we help you achieve higher goals',
                        image: (
                            <Animated.Image 
                                style={[styles.img1, { transform: [{ scale: scaleValue3 }] }]}
                                source={require('../assets/images/gpu.png')} 
                            />
                        ),
                    },
                ]}
            />
        </LinearGradient>
    );
}

export default OnboardingScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    button: {
        marginHorizontal: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: '#4A6FB1', 
        borderRadius: 5,
        
    },
    buttonText: {
        color: '#FFFFFF', 
        fontWeight: 'bold',
    },
    img1: {
        width: 250,
        height: 250,
    },
});
