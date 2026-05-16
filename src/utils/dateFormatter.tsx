export const formatDate = (dateString: string): string => {
    if (!dateString) return '-';

    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};

export const formatTime = (dateString: string): string => {
    if (!dateString) return '-';

    const dateObj = new Date(dateString);
    const time = dateObj.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    return time.replace('.', ':');
};

export const getShortDay = (dateString: any) => {
    if (!dateString) return '-';
    const dateObj = new Date(dateString);
    const dayStr = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    return dayStr.substring(0, 3);
};

export const getDateNumber = (dateString: any) => {
    if (!dateString) return '-';
    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString('id-ID', { day: '2-digit' });
};