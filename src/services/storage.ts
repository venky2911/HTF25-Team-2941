import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@workout_logger_data';

export const saveWorkoutData = async (data) => {
    try {
        const existingData = await getWorkoutData();
        const updatedData = existingData ? [...existingData, data] : [data];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    } catch (error) {
        console.error('Error saving workout data:', error);
    }
};

export const getWorkoutData = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Error retrieving workout data:', error);
        return null;
    }
};

export const clearWorkoutData = async () => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing workout data:', error);
    }
};