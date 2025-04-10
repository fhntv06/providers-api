export const getStorage = (name = 'token') => {
    const value = localStorage.getItem(name)
    return (value && value !== 'undefined') ? value : ''
}

export const setStorage = (name = 'token', value) => {
    localStorage.setItem(name, value)
}

export const removeStorage = (name = 'token') => {
    localStorage.removeItem(name)
}
