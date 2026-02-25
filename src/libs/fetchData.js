import {exchangeApiConfig} from "../config.js"
import { tryCatch } from "../utils/tryCatch.js"
import axios from "axios"

export function fetchData({ url }){
  let status = "idle"
  let data = null
  let error = null

  async function fetch(){
    if(status !== 'idle') return

    const uri = `${exchangeApiConfig.apiUri}/${exchangeApiConfig.apiKey}/${url}`

    status = 'loading'

    const res = await tryCatch(axios.get(uri)) 

    if(!res.success) {
      error = res.error ?? "Something went wrong, could not retrieve currency rates"
      status = 'error'
      return 
    }
    
    data = res.data
    status = "success"
  }

  return {
    fetch,
    get data(){
      if(status === 'error') throw Error(error ?? "Could not retrieve currency rates")
      return data
    },
    isError(){
      return status === 'error'
    },
    isSuccess(){
      return status === "success"
    }
  }
}