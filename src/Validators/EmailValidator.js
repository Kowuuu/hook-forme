
const invalidEmails=[
    "admin@gmail.com", "test@gmail.com"
];


export const EmailValidator={
    required:"Email is required",
    pattern:{
        value:/^[A-Z0-9._%+-]+@gmail.com$/i,
        message: 'Must be a valid email address'
    },
    minLength:{
        value:10,
        message:"Email must be atleast 10 characters long"
    },
    validate:{
        invalidEmailCheck:value=>!invalidEmails.includes(value)|| "This email is invalid"
    }
};