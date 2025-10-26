export type Workout = {
    id: string;
    date: string;
    type: string;
    duration: number; // in minutes
    sets: Set[];
};

export type Set = {
    exercise: string;
    reps: number;
    weight: number; // in kg
};

export type UserProfile = {
    id: string;
    name: string;
    age: number;
    weight: number; // in kg
    height: number; // in cm
};

export type ProgressInsight = {
    date: string;
    workoutId: string;
    insights: string[];
};

export type AppSettings = {
    notificationsEnabled: boolean;
    theme: 'light' | 'dark';
};