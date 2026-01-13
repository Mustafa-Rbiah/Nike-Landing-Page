import { shoe8 } from "../assets/images";
import button from "../constants/button";
const SuperQuality = () => {
  return (
    <section id="about-us"
    className=" flex justify-between items-center max-lg:flex-col gap-10 w-full max-container">
      <div className="flex flex-1 flex-col">
          <h2 className="mt-10 font-palanquin text-4xl capitalize font-bold lg:max-w-lg"> 
          We provide you
          <br />
          <span className="text-coral-red ">super </span>
          <span className="text-coral-red ">quality </span> shoes
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">Based in Beaverton, Oregon, NIKE, Inc. includes the Nike, Converse, and Jordan brands. Nike is the leading sports brand in the world because.</p>
        <p className="mt-6 lg:max-w-lg info-text">Our dedication to detail and exellence ensures your statisfaction</p>
        <div className="mt-11">
          {button({label:"View details"})}
        </div>
      </div> 
      <div className=" flex-1 flex justify-center items-center">
        <img src={shoe8} alt="shoe8" width={570} height={522} className="object-contain" />
      </div>
    </section>
  )
}


export default SuperQuality