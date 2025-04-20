export const getLocalStorage = (name = 'token') => {
    const value = localStorage.getItem(name)
    return (value && value !== 'undefined') ? value : ''
}

export const setLocalStorage = (name = 'token', value) => {
    localStorage.setItem(
        name,
        typeof value === 'object'
            ? JSON.stringify(value)
            : value
    )
}

export const removeLocalStorage = (name = 'token') => {
    localStorage.removeItem(name)
}
