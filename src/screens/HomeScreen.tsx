import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProgressChart from '../components/charts/ProgressChart';
import { Button } from '../components/ui/Button';

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Your Workout Logger</Text>
            <ProgressChart />
            <Button title="Log Workout" onPress={() => { /* Navigate to Workout Log Screen */ }} />
            <Button title="View Insights" onPress={() => { /* Navigate to Insights Screen */ }} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});

export default HomeScreen;