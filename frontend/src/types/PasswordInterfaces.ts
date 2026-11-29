export interface PasswordRestrictions {
    hasUpperCase: boolean,
    hasLowerCase: boolean,
    hasNumber: boolean,
    hasSpecialChars: boolean
}

export interface PasswordRules {
    id: string,
    label: string,
    isMet: (pwd: string, rule: PasswordRestrictions) => boolean
}