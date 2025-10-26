import { format, parseISO, isBefore, isAfter } from 'date-fns';

export const formatDate = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, 'MMMM d, yyyy');
};

export const isDateBefore = (date1: string, date2: string): boolean => {
    return isBefore(parseISO(date1), parseISO(date2));
};

export const isDateAfter = (date1: string, date2: string): boolean => {
    return isAfter(parseISO(date1), parseISO(date2));
};