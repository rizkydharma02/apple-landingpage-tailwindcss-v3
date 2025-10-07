import { dataComparison } from '../assets/comparison/data-comparison';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Comparison = (props) => {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <section id="bandingkan-ipad" className="bg-[#F5F5F7] py-[150px] w-full">
        <div className="flex justify-between items-center mx-auto mb-[80px] container" data-aos={props.animation} data-aos-delay={props.animationDelay}>
          <h1 className="font-semibold text-[56px] text-black-apple">Jelajahi jajarannya.</h1>
          <a href="/" className="text-blue-apple text-base hover:underline">
            Bandingkan semua model
          </a>
        </div>
        <div className="grid grid-cols-4 mx-auto container">
          {/* ipad pro */}
          <div className="flex flex-col" data-aos={props.animationCard1} data-aos-delay={props.animationDelayCard1}>
            <div className="flex flex-col px-[10px]">
              <img src={dataComparison.ipadPro} alt="Ipad Pro" className="mx-auto mb-[40px] w-[300px] h-auto hover:scale-105 transition-all" />
              <div className="flex justify-center gap-[6px] mb-[26px] w-full">
                <span className="bg-finish-silver rounded-full w-3 h-3"></span>
                <span className="bg-finish-silver rounded-full w-3 h-3"></span>
                <span className="bg-finish-space-black rounded-full w-3 h-3"></span>
              </div>
              <p className="mb-2 text-red-apple text-base text-center">Baru</p>
              <h6 className="mb-1 text-subheading text-center">iPad Pro</h6>
              <p className="mb-[38px] px-5 h-[74px] text-base text-center">Pengalaman iPad terbaik dengan teknologi paling canggih.</p>
              <div className="flex gap-4 mx-auto mb-[54px]">
                <button className="bg-blue-apple hover:opacity-70 px-5 py-[10px] rounded-full text-white text-base transition-all">Selengkapnya</button>
                <button className="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Beli</button>
              </div>
            </div>
            <hr className="border-gray-400 border-t" />
            <div className="grid grid-list px-5 pt-[52px]">
              <div className="flex flex-col gap-2">
                <h6 className="font-medium text-subheading text-center">13” atau 11″</h6>
                <p className="text-xs text-center">Teknologi Promotion</p>
                <p class="text-xs text-center">Warna luas P3</p>
                <p class="text-xs text-center">
                  Opsi kaca layar nano-texture <br />
                  di model 1 TB dan 2 TB
                </p>
              </div>
              <div className="flex flex-col items-center">
                <img src={dataComparison.m4} className="w-[36px] h-auto" alt="Prosesor M4" />
                <p className="mt-auto text-xs text-center">Chip M4</p>
              </div>
              <div className="flex flex-col items-center">
                <img src={dataComparison.cameraIpadPro} className="w-[36px] h-auto" alt="Kamera ipad Pro" />
                <p className="mt-auto text-xs text-center">Kamera Wide 12 MP</p>
                <p class="text-xs text-center">Video 4K, ProRes</p>
              </div>
            </div>
          </div>
          {/* Ipad Air */}
          <div class="flex flex-col" data-aos={props.animationCard2} data-aos-delay={props.animationDelayCard2}>
            <div class="flex flex-col px-[10px]">
              <img src={dataComparison.ipadAir} class="mx-auto mb-[40px] w-[296px] h-auto hover:scale-105 transition-all" alt="iPad Air" />
              <div class="flex justify-center gap-[6px] mb-[26px] w-full">
                <span class="bg-finish-silver rounded-full w-3 h-3"></span>
                <span class="bg-finish-space-black rounded-full w-3 h-3"></span>
              </div>
              <p class="mb-2 text-red-apple text-base text-center">Baru</p>
              <h6 class="mb-1 text-subheading text-center">iPad Air</h6>
              <p class="mb-[38px] px-5 h-[74px] text-base text-center">Performa hebat dalam desain tipis dan ringan.</p>
              <div class="flex gap-4 mx-auto mb-[54px]">
                <button class="bg-blue-apple hover:opacity-70 px-5 py-[10px] rounded-full text-white text-base transition-all">Selengkapnya</button>
                <button class="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Beli </button>
              </div>
            </div>
            <hr class="border-gray-400 border-t" />
            <div class="grid grid-list px-5 pt-[52px]">
              <div class="flex flex-col gap-2">
                <h6 class="font-medium text-subheading text-center">13” atau 11″</h6>
                <p class="text-xs text-center">Layar Liquid Retina3</p>
                <p class="text-xs text-center">Warna luas P3</p>
                <p class="text-[#6E6E73] text-xs text-center">
                  Jika diukur secara diagonal sebagai persegi, iPad Air 13 inci memiliki ukuran 12,9 inci dan iPad Air 11 inci memiliki ukuran 10,86 inci. Area bidang layar berukuran lebih kecil.
                </p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.m2} class="w-[36px] h-auto" alt="Prosesor M2" />
                <p class="mt-auto text-xs text-center">Chip M2</p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.cameraIpadAir} class="w-[36px] h-auto" alt="Kamera ipad Air" />
                <div class="flex flex-col gap-2 mt-auto">
                  <p class="text-xs text-center">Kamera Wide 12 MP</p>
                  <p class="text-xs text-center">Video 4K</p>
                </div>
              </div>
            </div>
          </div>
          {/* iPad */}
          <div class="flex flex-col" data-aos={props.animationCard3} data-aos-delay={props.animationDelayCard3}>
            <div class="flex flex-col px-[10px]">
              <img src={dataComparison.ipad} class="mx-auto mb-[40px] w-[216px] h-auto hover:scale-105 transition-all" alt="iPad" />
              <div class="flex justify-center gap-[6px] mb-[26px] w-full">
                <span class="bg-finish-silver rounded-full w-3 h-3"></span>
                <span class="bg-finish-space-black rounded-full w-3 h-3"></span>
              </div>
              <p class="mb-2 text-red-apple text-base text-center">Harga Baru</p>
              <h6 class="mb-1 text-subheading text-center">iPad</h6>
              <p class="mb-[38px] px-5 h-[74px] text-base text-center">
                iPad kaya warna dengan layar sepenuhnya untuk semua hal yang Anda lakukan <br />
                tiap hari.
              </p>
              <div class="flex gap-4 mx-auto mb-[54px]">
                <button class="bg-blue-apple hover:opacity-70 px-5 py-[10px] rounded-full text-white text-base transition-all">Selengkapnya</button>
                <button class="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Beli </button>
              </div>
            </div>
            <hr class="border-gray-400 border-t" />
            <div class="grid grid-list px-5 pt-[52px]">
              <div class="flex flex-col gap-2">
                <h6 class="font-medium text-subheading text-center">10,9″</h6>
                <p class="text-xs text-center">Layar Liquid Retina</p>
                <p class="text-xs text-center">Warna sRGB</p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.a14} class="w-[36px] h-auto" alt="prosesor A14" />
                <p class="mt-auto text-xs text-center">Chip A14 Bionic</p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.cameraIpadAir} class="w-[36px] h-auto" alt="Kamera ipad" />
                <div class="flex flex-col gap-2 mt-auto">
                  <p class="text-xs text-center">Kamera Wide 12 MP</p>
                  <p class="text-xs text-center">Video 4K, ProRes</p>
                </div>
              </div>
            </div>
          </div>
          {/* iPad Mini */}
          <div class="flex flex-col" data-aos={props.animationCard4} data-aos-delay={props.animationDelayCard4}>
            <div class="flex flex-col px-[10px]">
              <img src={dataComparison.ipadMini} class="mx-auto mb-[40px] w-[170px] h-auto max-h-[340px] hover:scale-105 transition-all" alt="iPad Mini" />
              <div class="flex justify-center gap-[6px] mb-[26px] w-full">
                <span class="bg-finish-silver rounded-full w-3 h-3"> </span>
                <span class="bg-finish-space-black rounded-full w-3 h-3"></span>
              </div>
              <p class="invisible mb-2 text-red-apple text-base text-center">Baru</p>
              <h6 class="mb-1 text-subheading text-center">iPad Mini</h6>
              <p class="mb-[38px] px-5 h-[74px] text-base text-center">Pengalaman iPad sepenuhnya dalam desain ultra portabel.</p>
              <div class="flex gap-4 mx-auto mb-[54px]">
                <button class="bg-blue-apple hover:opacity-70 px-5 py-[10px] rounded-full text-white text-base transition-all">Selengkapnya</button>
                <button class="bg-transparent px-5 py-[10px] text-blue-apple text-base hover:underline transition-all">Beli </button>
              </div>
            </div>
            <hr class="border-gray-400 border-t" />
            <div class="grid grid-list px-5 pt-[52px]">
              <div class="flex flex-col gap-2">
                <h6 class="font-medium text-subheading text-center">8,3″</h6>
                <p class="text-xs text-center">Layar Liquid Retina</p>
                <p class="text-xs text-center">Teknologi ProMotion</p>
                <p class="text-xs text-center">Warna luas P3</p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.a15} class="w-[36px] h-auto" alt="prosesor m4" />
                <p class="mt-auto text-xs text-center">Chip A15 Bionic</p>
              </div>
              <div class="flex flex-col items-center">
                <img src={dataComparison.cameraIpadMini} class="w-[36px] h-auto" alt="Kamera ipad Mini" />
                <div class="flex flex-col gap-2 mt-auto">
                  <p class="text-xs text-center">Kamera Wide 12 MP</p>
                  <p class="text-xs text-center">Video 4K, ProRes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Comparison;
