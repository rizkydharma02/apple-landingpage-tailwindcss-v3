import { dataAccessories } from '../assets/accessories/data-accessories';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Accessories = (props) => {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section id="aksesoris" className="bg-[#F5F5F7] pt-[22px] pb-[100px] w-full">
        <div className="flex justify-between items-center mx-auto mb-[80px] container" data-aos={props.animation} data-aos-delay={props.animationDelay}>
          <h1 className="font-semibold text-[56px] text-black-apple">Aksesori penting untuk iPad.</h1>
        </div>
        <div className="gap-[20px] grid grid-cols-2 mx-auto container">
          <div className="flex flex-col justify-between bg-white px-8 pt-8 rounded-[28px] h-full max-h-[690px]" data-aos={props.animationCard1} data-aos-delay={props.animationDelayCard1}>
            <div className="flex flex-col items-center order-1 mt-6">
              <p className="mb-2 font-semibold text-red-apple text-xs text-center">Baru</p>
              <h3 className="mb-3 font-semibold text-subheading">Apple Pencil</h3>
              <p className="mb-[14px] text-base">Dari kepala. Turun ke layar.</p>
              <button className="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Selengkapnya</button>
            </div>
            <img src={dataAccessories.pencil} className="order-2 w-full h-auto" alt="Apple iPad Pencil" />
          </div>

          <div className="flex flex-col justify-between bg-white px-8 pb-8 rounded-[28px] h-full max-h-[690px]" data-aos={props.animationCard2} data-aos-delay={props.animationDelayCard2}>
            <div className="flex flex-col items-center order-2 mb-[24px]">
              <p className="mb-2 font-semibold text-red-apple text-xs text-center">Baru</p>
              <h3 className="mb-3 font-semibold text-subheading">Apple Keyboard</h3>
              <p className="mb-[14px] text-base">Ketik sepuasnya. Bawa ke mana saja.</p>
              <button className="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Selengkapnya</button>
            </div>
            <img src={dataAccessories.keyboard} className="order-1 w-full h-auto" alt="Apple iPad Pencil" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Accessories;
