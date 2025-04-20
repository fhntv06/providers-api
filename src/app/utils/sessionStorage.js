export const getSessionStorage = (name = 'token') => {
    const value = sessionStorage.getItem(name)
    return (value && value !== 'undefined') ? value : ''
}

export const setSessionStorage = (name = 'token', value) => {
    sessionStorage.setItem(
        name,
        typeof value === 'object'
            ? JSON.stringify(value)
            : value
    )
}

export const removeSessionStorage = (name = 'token') => {
    sessionStorage.removeItem(name)
}
