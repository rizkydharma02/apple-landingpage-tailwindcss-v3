import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import accordions from '../constant/accordion';
import { dataAccordion } from '../assets/accordion/data-accordion';

const Couple = (props) => {
  const [activeAccordion, setActiveAccordion] = useState('ipad-mac');

  useEffect(() => {
    AOS.init();
  }, []);

  const handleAccordionClick = (id) => {
    setActiveAccordion((prev) => (prev === id ? null : id));
  };

  const getImageSrc = () => {
    switch (activeAccordion) {
      case 'ipad-iphone':
        return `${dataAccordion.ipadIphone}`;
      case 'ipad-watch':
        return `${dataAccordion.ipadWatch}`;
      case 'ipad-mac':
      default:
        return `${dataAccordion.ipadMac}`;
    }
  };

  return (
    <section id="pasangan" className="pt-[150px] pb-[150px] w-full">
      <div className="flex justify-between items-center mx-auto mb-[80px] container" data-aos={props.animation} data-aos-delay={props.animationDelay}>
        <h1 className="font-semibold text-[56px] text-black-apple">Pasangan sempurna.</h1>
      </div>

      <div className="mx-auto container">
        <div className="flex bg-background rounded-[28px]" data-aos={props.animationCard1} data-aos-delay={props.animationDelayCard1}>
          <div className="p-[120px] w-full max-w-[590px]">
            {accordions.map((item) => (
              <div key={item.id} className="accordion">
                <div className="flex justify-between py-6 font-semibold text-subheading cursor-pointer" onClick={() => handleAccordionClick(item.id)}>
                  {item.title}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`size-6 transition-transform ${activeAccordion === item.id ? 'rotate-180' : ''}`}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                  </svg>
                </div>
                <div className={`text-base transition-all overflow-hidden ${activeAccordion === item.id ? 'max-h-[300px] mb-6' : 'max-h-0'}`}>{item.content}</div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center w-full">
            <img src={getImageSrc()} alt="image accordion" className="w-auto h-[500px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Couple;
