import axios from 'axios';

const AI_API_URL = 'https://api.example.com/ai'; // Replace with your actual AI API URL

export const getWorkoutInsights = async (workoutData) => {
    try {
        const response = await axios.post(`${AI_API_URL}/insights`, workoutData);
        return response.data;
    } catch (error) {
        console.error('Error fetching workout insights:', error);
        throw error;
    }
};

export const suggestWeightIncrease = (currentWeight, performanceData) => {
    // Logic to suggest weight increase based on performance data
    const averagePerformance = performanceData.reduce((acc, val) => acc + val, 0) / performanceData.length;
    if (averagePerformance > 0.8 * currentWeight) {
        return currentWeight + 5; // Suggest increasing weight by 5 units
    }
    return currentWeight; // No increase suggested
};

export const suggestIntensityAdjustment = (currentIntensity, fatigueLevel) => {
    // Logic to suggest intensity adjustment based on fatigue level
    if (fatigueLevel > 7) {
        return currentIntensity - 1; // Suggest lowering intensity
    } else if (fatigueLevel < 4) {
        return currentIntensity + 1; // Suggest increasing intensity
    }
    return currentIntensity; // No adjustment suggested
};

export const scheduleLighterSession = (lastWorkoutDate) => {
    const today = new Date();
    const lastWorkout = new Date(lastWorkoutDate);
    const daysSinceLastWorkout = Math.floor((today - lastWorkout) / (1000 * 60 * 60 * 24));

    if (daysSinceLastWorkout < 3) {
        return true; // Suggest scheduling a lighter session
    }
    return false; // No lighter session needed
};