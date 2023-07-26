export const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
}

export const validatePassword = (password) => {
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]*)[A-Za-z\d@$!%*?&]{8,}$/;
    return re.test(password);
}

export const wrongPasswordMessage = 'Password must contain at least 8 characters, one uppercase, one lowercase and one number';
export const wrongEmailMessage = 'Please enter a valid email address';