import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
const ListIpad = (props) => {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <section id="list-ipad" className="bg-background py-[150px] w-full">
      <div className="mx-auto container">
        <div className="flex justify-between items-center mb-[80px]" data-aos={props.animation} data-aos-delay={props.animationDelay}>
          <h1 className="font-semibold text-[48px] text-black-apple">iPad</h1>
        </div>
        <div className="flex gap-[88px]">
          <div className="flex flex-col" data-aos={props.animationCard1} data-aos-delay={props.animationDelayCard1}>
            <h3 class="mb-[14px] text-[#6e6e73] text-xs">Jelajahi iPad</h3>
            <ul className="flex flex-col gap-[12px] font-semibold text-subheading mb[30px]">
              <li>Jelajahi Semua Model iPad</li>
              <li>iPad Pro</li>
              <li>iPad Air</li>
              <li>iPad</li>
              <li>iPad mini</li>
              <li>Apple Pencil</li>
              <li>Papan ketik</li>
            </ul>
            <ul className="flex flex-col gap-[14px] font-semibold text-sm">
              <li>Bandingkan iPad</li>
              <li>Mengapa iPad</li>
            </ul>
          </div>
          <div className="flex flex-col" data-aos={props.animationCard2} data-aos-delay={props.animationDelayCard2}>
            <h3 className="mb-[14px] text-[#6e6e73] text-xs">Lainnya dari iPad</h3>
            <ul className="flex flex-col gap-[12px] mb-[30px] text-sm">
              <li>Dukungan iPad</li>
              <li>Produk AppleCare</li>
              <li>Pratinjau iPadOS 18</li>
              <li>Apple Intelligence</li>
              <li>Aplikasi buatan Apple - Apple</li>
              <li>iCloud+</li>
              <li>Pendidikan</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListIpad;
