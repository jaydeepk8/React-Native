import React from "react";
import { View, StyleSheet, Text } from "react-native";
import Onboarding from 'react-native-onboarding-swiper';
import LottieView from 'lottie-react-native';

export default function OnboardingScreen() {
    return (
        <View style={styles.container}>
            <Onboarding 
                containerStyles={{paddingHorizontal: 15}}
                pages={[
                    {
                        backgroundColor: '#a7f3d0',
                        image: (
                            <View style={styles.lottieContainer}>
                                <LottieView
                                    source={require('../assets/animations/productivity.json')}
                                    autoPlay
                                    loop
                                    style={styles.lottie}
                                />
                            </View>
                        ),
                        title: 'Boost Productivity',
                        subtitle: 'Get the most out of to boost productivity',
                    },
                    {
                        backgroundColor: '#fef3c7',
                        image: (
                            <View style={styles.lottieContainer}>
                            <LottieView
                                source={require('../assets/animations/work.json')}
                                autoPlay
                                loop
                                style={styles.lottie}
                            />
                        </View>
                        ),
                        title: 'Work Seamlessly',
                        subtitle: 'Get your work done seamlessly without interruption',
                    },
                    {
                        backgroundColor: '#a78bfa',
                        image: (
                            <View style={styles.lottieContainer}>
                                <LottieView
                                    source={require('../assets/animations/goal.json')}
                                    autoPlay
                                    loop
                                    style={styles.lottie}
                                />
                            </View>
                        ),
                        title: 'Achieve Higher Goals',
                        subtitle: 'By boosting productivity, we help you achieve higher goals',
                    },
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    lottieContainer: {
        width: '100%',
        alignItems: 'center', 
        justifyContent: 'center', 
    },
    lottie: {
        width: 300,
        height: 300 
    }
});
