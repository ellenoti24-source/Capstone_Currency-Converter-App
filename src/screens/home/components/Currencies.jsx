import {useState} from "react"
import { useApiClient } from "../../../hooks/useApiClient.js"
import { SUPPORTED_CURRENCIES } from "../../../contants.js"
import { Visibility } from "../../../components/ui/Visibility.jsx"
import {  CurrencyCard } from "./CurrencyCard.jsx"

export function Currencies(){
  const {currencies, error, isLoading} = useCurrencies()

  return (
    <section>
      
      <Visibility show={currencies}>
        { currencies.map(({ image, currency, exchangeRate }) => (
          <CurrencyCard key={currency} image={image} name={currency} exchangeRate={exchangeRate} />
        )) }
      </Visibility>
    </section>
  )
}

function useCurrencies(){
  const apiClient = useApiClient()
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currencies, setCurrencies] = useState(null)

  useEffect(() => {
    if(currencies || isLoading) return 

    const getCurrencies = async () => {
      setIsLoading(true)
      setError(null)

      const fetcher = apiClient({ url: "USD" })
      await fetcher.fetch()

      if(fetcher.isError()){
        setError(fetcher.error)
        setIsLoading(false)
        return
      }
      
      const data = fetcher.data
      setCurrencies(() => SUPPORTED_CURRENCIES.map(({ currency, image }) => ({
        exchangeRate: data.conversion_rates[currency],
        image,
        currency
      })))
      setIsLoading(false)
    }

  }, [apiClient, currencies])

  return { currencies, isLoading, error }
}