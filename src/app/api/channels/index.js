import { get } from '../core'

export const getChannels = () => get('models/channels/')
export const getChannelsByProvider = (provider) => get(`models/channels-by-provider/${provider}/`)
