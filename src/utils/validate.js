export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const isValidPhone = (phone) => {
    if(!phone) return false;
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    const regex = /^(84|0[3|5|7|8|9])([0-9]{8})$/;
    return regex.test(cleanPhone);
};