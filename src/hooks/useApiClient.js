import {fetchData} from "../libs/fetchData.js"

export function useApiClient(){
  return useMemo(() => fetchData, [])
}