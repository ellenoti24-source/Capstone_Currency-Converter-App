const apiUri = import.meta.vite.VITE_EXCHANGE_RATE_API_URL
const apiKey = import.meta.vite.VITE_EXCHANGE_RATE_API_KEY

if(!apiUri) throw Error("Exchange rate api not defined")
if(!apiKey) throw Error("Exchange rate api key not defined")

export const exchangeApiConfig = {
  apiUri,
  apiKey
}