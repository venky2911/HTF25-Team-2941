import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button } from '../components/ui/Button';
import { useWorkout } from '../hooks/useWorkout';
import { WorkoutEntry } from '../models';

const WorkoutLogScreen = () => {
    const { workouts, fetchWorkouts } = useWorkout();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadWorkouts = async () => {
            await fetchWorkouts();
            setLoading(false);
        };
        loadWorkouts();
    }, [fetchWorkouts]);

    const renderWorkoutItem = ({ item }: { item: WorkoutEntry }) => (
        <View style={styles.workoutItem}>
            <Text style={styles.workoutText}>{item.exercise}</Text>
            <Text style={styles.workoutText}>Sets: {item.sets}</Text>
            <Text style={styles.workoutText}>Reps: {item.reps}</Text>
            <Text style={styles.workoutText}>Weight: {item.weight} lbs</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Workout Log</Text>
            {loading ? (
                <Text>Loading...</Text>
            ) : (
                <FlatList
                    data={workouts}
                    renderItem={renderWorkoutItem}
                    keyExtractor={(item) => item.id.toString()}
                />
            )}
            <Button title="Add Workout" onPress={() => {/* Navigate to Add Workout Screen */}} />
        </View>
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
        marginBottom: 16,
    },
    workoutItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    workoutText: {
        fontSize: 16,
    },
});

export default WorkoutLogScreen;