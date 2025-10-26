import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ProgressChart from '../components/charts/ProgressChart';
import { getInsights } from '../services/aiService';

const InsightsScreen = () => {
    const insights = getInsights();

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Workout Insights</Text>
            <Text style={styles.subtitle}>Personalized Feedback</Text>
            <Text style={styles.insightText}>{insights.feedback}</Text>
            <ProgressChart data={insights.progressData} />
            <Text style={styles.subtitle}>Tips for Improvement</Text>
            {insights.tips.map((tip, index) => (
                <Text key={index} style={styles.tipText}>
                    - {tip}
                </Text>
            ))}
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
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginVertical: 12,
    },
    insightText: {
        fontSize: 16,
        marginBottom: 12,
    },
    tipText: {
        fontSize: 16,
        marginBottom: 4,
    },
});

export default InsightsScreen;