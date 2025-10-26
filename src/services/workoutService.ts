import { Workout } from '../models';
import { getStoredWorkouts, saveWorkout } from './storage';

export const logWorkout = async (workout: Workout): Promise<void> => {
    const workouts = await getStoredWorkouts();
    workouts.push(workout);
    await saveWorkout(workouts);
};

export const getWorkouts = async (): Promise<Workout[]> => {
    return await getStoredWorkouts();
};

export const getWorkoutById = async (id: string): Promise<Workout | undefined> => {
    const workouts = await getStoredWorkouts();
    return workouts.find(workout => workout.id === id);
};