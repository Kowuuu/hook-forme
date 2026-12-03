
const invalidPasswords=[
    "admin","123456"
];

export const PasswordValidator = {
    required:true,
    validate:{
        trimCheck: value=>value.trim()!==''||"Password cant be empty or spaces only",
        invalidPasswordsCheck:value=>!invalidPasswords.includes(value)|| "This password is invalid",
        capitalLetterCheck:value=>/[A-Z]/.test(value)||"Password must include atleast one cappital letter",
        signLetterCheck:value=>/[!@#$%]/.test(value)||"Password must include atleast one sign(!@#$%)",
    },
    minLength:{
        value:5,
        message:"Password must be at least 5 characters"
    },
    maxLength:{
        value:16,
        message:"Password cant be more then 16 characters"
    }
}