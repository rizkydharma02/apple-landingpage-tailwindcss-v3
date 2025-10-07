import { dataSlider } from '../assets/slider/data-slider';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const Hero = (props) => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <section id="ipad" className="mx-auto pt-[90px] pb-[150px] w-full max-w-[1638px]">
        <div className="flex justify-between items-center mx-auto mb-[80px] pr-2 pl-2 w-full" data-aos={props.animation} data-aos-delay={props.animationDelay}>
          <h1 className="font-semibold text-black-apple text-heading">iPad</h1>
          <p className="font-semibold text-black-apple text-subheading">Sentuh, gambar, dan ketik di satu perangkat istimewa.</p>
        </div>
        <iframe
          className="p-[30px] rounded-[44px] w-full h-[680px] overflow-hidden"
          src="https://www.youtube.com/embed/8aExk3WHGN4"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </section>
      <section id="kenali-ipad" className="pb-[150px] w-full">
        <div className="flex justify-start mx-auto pr-2 pl-2 w-full max-w-[1638px]" data-aos={props.animationCard1} data-aos-delay={props.animationDelayCard1}>
          <h1 className="mb-[80px] font-semibold text-[56px] text-black-apple">Kenali iPad lebih dalam.</h1>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation]}
          slidesPerView="auto"
          spaceBetween={30}
          centeredSlides={true}
          initialSlide={0}
          navigation={{
            nextEl: '.btn-next',
            prevEl: '.btn-prev',
          }}
          className="swiper"
          breakpoints={{
            640: {
              slidesPerView: 1.2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 1.5,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 2.5,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 3.2,
              spaceBetween: 24,
            },
          }}
        >
          {/* Slider 1 */}
          <SwiperSlide data-aos={props.animationCard2} data-aos-delay={props.animationDelayCard2}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.productive})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">Produktivitas</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">
                    Tempat kerja Anda <br />
                    bisa di mana saja.
                  </p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slider 2 */}
          <SwiperSlide data-aos={props.animationCard3} data-aos-delay={props.animationDelayCard3}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.creative})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">Kreativitas</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">
                    Bebaskan <br />
                    jiwa seni Anda.
                  </p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slider 3 */}
          <SwiperSlide data-aos={props.animationCard4} data-aos-delay={props.animationDelayCard4}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.learning})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">Belajar</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">
                    Ruang kelas Anda <br />
                    bisa di mana saja.
                  </p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slider 4 */}
          <SwiperSlide data-aos={props.animationCard5} data-aos-delay={props.animationDelayCard5}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.entertaint})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">Hiburan</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">
                    Bersantai. Menonton.
                    <br />
                    Bermain.
                  </p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slider 5 */}
          <SwiperSlide data-aos={props.animationCard6} data-aos-delay={props.animationDelayCard6}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.pencil})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">Apple Pencil</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">
                    Dari kepala. <br />
                    Turun ke layar.
                  </p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slider 6 */}
          <SwiperSlide data-aos={props.animationCard7} data-aos-delay={props.animationDelayCard7}>
            <div className="bg-cover bg-no-repeat my-auto p-[32px] rounded-[28px] w-full h-[750px] hover:scale-105 transition-all" style={{ backgroundImage: `url(${dataSlider.ipadOS})` }}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex flex-col">
                  <p className="mb-2 font-semibold text-white text-base">iPadOS + Aplikasi</p>
                  <p className="font-semibold text-[28px] text-white leading-normal">Kekuatan super bawaan siap pakai setiap hari.</p>
                </div>
                <button className="flex justify-center items-center bg-[#4A4143] ml-auto rounded-full w-9 h-9">
                  <svg xmlns="http://www.w3.org/2000/svg" className="fill-current w-[18px] h-[18px] text-[#FEF5F5]" viewBox="0 0 20 20">
                    <path d="M17.25,8.51H11.5V2.75A1.5,1.5,0,0,0,10,1.25h0a1.5,1.5,0,0,0-1.5,1.5V8.5H2.75a1.5,1.5,0,0,0,0,3H8.5v5.75a1.5,1.5,0,0,0,1.5,1.5h0a1.5,1.5,0,0,0,1.5-1.5V11.5h5.75a1.5,1.5,0,0,0,0-3Z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <div className="flex justify-end gap-4 mt-5 pr-[133px] w-full">
          <button className="btn-prev">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
              <path d="M21.559,12.062 L15.618,17.984 L21.5221,23.944 C22.105,24.533 22.1021,25.482 21.5131,26.065 C21.2211,26.355 20.8391,26.4999987 20.4571,26.4999987 C20.0711,26.4999987 19.6851,26.352 19.3921,26.056 L12.4351,19.034 C11.8531,18.446 11.8551,17.4999987 12.4411,16.916 L19.4411,9.938 C20.0261,9.353 20.9781,9.354 21.5621,9.941 C22.1471,10.528 22.1451,11.478 21.5591,12.062 L21.559,12.062 Z"></path>
            </svg>
          </button>
          <button className="btn-next">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
              <path d="M23.5587,16.916 C24.1447,17.4999987 24.1467,18.446 23.5647,19.034 L16.6077,26.056 C16.3147,26.352 15.9287,26.4999987 15.5427,26.4999987 C15.1607,26.4999987 14.7787,26.355 14.4867,26.065 C13.8977,25.482 13.8947,24.533 14.4777,23.944 L20.3818,17.984 L14.4408,12.062 C13.8548,11.478 13.8528,10.5279 14.4378,9.941 C15.0218,9.354 15.9738,9.353 16.5588,9.938 L23.5588,16.916 L23.5587,16.916 Z"></path>
            </svg>
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
