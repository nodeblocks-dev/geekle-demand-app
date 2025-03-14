export const formatDate = (dateString?: string): string => {
  if (!dateString) return '-';

  try {
    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return '-';
    }

    const year = date.getFullYear();
    // getMonth() returns 0-11, so add 1 to get 1-12
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}/${month}/${day}`;
  } catch {
    return '-';
  }
};
