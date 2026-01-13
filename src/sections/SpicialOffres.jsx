import { arrowRight } from "../assets/icons"
import { offer } from "../assets/images"
import button from "../constants/button"

const SpicialOffres = () => {
  return (
    <section className='flex justify-between items-center max-xl:flex-col-reverse gap-10 max-container'>
      <div className='flex-1'>
        <img
          src={offer}
          alt='Shoe Promotion'
          width={773}
          height={687}
          className='object-contain w-full'
        />
      </div>
      <div className="flex flex-1 flex-col">
          <h2 className="font-palanquin text-4xl font-bold">       
          <span className="text-coral-red ">special </span> offer
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.</p>
        <p className="mt-6 lg:max-w-lg info-text">Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.</p>
        <div className="mt-11 flex flex-wrap gap-4">
          {button({label: "shop now", iconURL: arrowRight})}
          {button({label:"learn more", backgroundColor:"bg-white", borderColor:"border-slate-gray"})}
        </div>
      </div> 
    </section>
  )
}

export default SpicialOffres;