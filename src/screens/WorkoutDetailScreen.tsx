import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ProgressChart } from '../components/charts/ProgressChart';
import { Button } from '../components/ui/Button';

const WorkoutDetailScreen = ({ route }) => {
    const { workout } = route.params;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{workout.name}</Text>
            <Text style={styles.date}>{workout.date}</Text>
            <Text style={styles.details}>{workout.details}</Text>
            <ProgressChart data={workout.progress} />
            <Button title="Log New Set" onPress={() => {/* Navigate to log new set */}} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    date: {
        fontSize: 16,
        color: '#888',
        marginBottom: 16,
    },
    details: {
        fontSize: 16,
        marginBottom: 16,
    },
});

export default WorkoutDetailScreen;