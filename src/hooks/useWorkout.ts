import { useState, useEffect } from 'react';
import { Workout } from '../models';
import { logWorkout, getWorkouts } from '../services/workoutService';

const useWorkout = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchWorkouts = async () => {
            setLoading(true);
            const fetchedWorkouts = await getWorkouts();
            setWorkouts(fetchedWorkouts);
            setLoading(false);
        };

        fetchWorkouts();
    }, []);

    const addWorkout = async (workout: Workout) => {
        await logWorkout(workout);
        setWorkouts(prev => [...prev, workout]);
    };

    return {
        workouts,
        loading,
        addWorkout,
    };
};

export default useWorkout;