import {APP_NAME} from "../../../contants.js"

export function TopBar(){

  return (
    <div className="relative h-50">
      <img src="/bg.jpg" title={APP_NAME} className='size-full object-cover absolute z-0 inset-0' />
      <div className="absolute inset-0 bg-linear-to-b from-slate-200/20 to-slate-400/50" />

      <header className="max-w-6xl mx-auto absolute inset-0 px-4 z-10">
        <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-4xl">{APP_NAME}</h1>
      </header>
    </div>
  )
}