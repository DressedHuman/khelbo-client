export const formatHour = (hour) => {
  const suffix = hour % 24 < 12 ? 'AM' : 'PM';
  return `${hour % 12 || 12} ${suffix}`;
};

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatMoney = (amount) => `৳${amount.toLocaleString('en-US')}`;

// Today in Bangladesh as YYYY-MM-DD
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });

export const currentHour = () =>
  Number(new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit' }));
