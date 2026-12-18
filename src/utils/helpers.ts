export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatTime = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getRoleLabel = (role: string): string => {
  const roles: Record<string, string> = {
    USER: 'Patient',
    DOCTOR: 'Doctor',
    ADMIN: 'Administrator',
  };
  return roles[role] || role;
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    PENDING: 'yellow',
    CONFIRMED: 'green',
    CANCELLED: 'red',
    COMPLETED: 'blue',
    IN_PROGRESS: 'blue',
  };
  return colors[status] || 'gray';
};
