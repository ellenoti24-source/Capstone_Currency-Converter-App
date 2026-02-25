import { Link } from "react-router"
import { ArrowRightLeft } from "lucide-react"

export function CurrencyCard({ name,  image, exchangeRate }){

  return (
    <li className="grid grid-cols-[auto_1fr_auto] gap-x-2 px-2 bg-amber-200"> 
      <div className="rounded-2xl overflow-hidden">
        <img src={image} className="size-30" />
      </div>

      <div>
        <span className="text-white"> {name} </span>
        <p className="text-white/80">{ exchangeRate }</p>
      </div>
      
      <Link to={`/${name}`} className="grid gap-y-2 aspect-square rounded-md p-2">
        Convert
        <ArrowRightLeft className="size-4" />
      </Link>
    </li>
  )
}