export const getSessionStorage = (name = 'token') => {
    const value = sessionStorage.getItem(name)
    return (value && value !== 'undefined') ? value : ''
}

export const setSessionStorage = (name = 'token', value) => {
    sessionStorage.setItem(name, value)
}

export const removeSessionStorage = (name = 'token') => {
    sessionStorage.removeItem(name)
}
