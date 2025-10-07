import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { svgAssets } from '../assets/data-svg';

const Navbar = (props) => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
    AOS.refresh();
  }, []);
  return (
    <header className="bg-background w-full">
      <nav className="flex mx-auto w-full max-w-[996px] h-[44px]">
        <div>
          <svg class="w-[14px] h-[44px]" viewBox="0 0 14 44" xmlns="http://www.w3.org/2000/svg">
            <path d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7248 3.0365 3.5132 3.5132 0 0 0 2.1379 3.2223 8.394 8.394 0 0 1 -1.0948 2.2618c-.6816.9812-1.3943 1.9623-2.4787 1.9623s-1.3633-.63-2.613-.63c-1.2187 0-1.6525.6507-2.644.6507s-1.6834-.9089-2.4787-2.0243a9.7842 9.7842 0 0 1 -1.6628-5.2776c0-3.0984 2.014-4.7405 3.9969-4.7405 1.0535 0 1.9314.6919 2.5924.6919.63 0 1.6112-.7333 2.8092-.7333a3.7579 3.7579 0 0 1 3.1604 1.5802zm-3.7284-2.8918a3.5615 3.5615 0 0 0 .8469-2.22 1.5353 1.5353 0 0 0 -.031-.32 3.5686 3.5686 0 0 0 -2.3445 1.2084 3.4629 3.4629 0 0 0 -.8779 2.1585 1.419 1.419 0 0 0 .031.2892 1.19 1.19 0 0 0 .2169.0207 3.0935 3.0935 0 0 0 2.1586-1.1368z"></path>
          </svg>
        </div>
        <ul className="flex justify-between items-center mx-[54px] w-full">
          <li className="group hover:cursor-pointer">
            <div className="text-black text-xs">Mac</div>
            <div className="top-[54px] right-0 left-0 z-10 absolute bg-background h-0 group-hover:h-[514px] overflow-hidden transition-all duration-500">
              <div className="flex gap-[88px] mx-auto pt-[40px] pb-16 w-full max-w-[996px]">
                <div className="flex flex-col">
                  <h3 className="mb-[14px] text-[#6e6e73] text-xs">Jelajahi Mac</h3>
                  <ul className="flex flex-col gap-[12px] mb-[30px] font-semibold text-subheading">
                    <li>Jelajahi Semua Model Mac</li>
                    <li>Mac Pro</li>
                    <li>Mac Air</li>
                    <li>Mac</li>
                    <li>Mac mini</li>
                    <li>Apple Pencil</li>
                    <li>Papan ketik</li>
                  </ul>
                  <ul className="flex flex-col gap-[14px] font-semibold">
                    <li>Bandingkan Mac</li>
                    <li>Mengapa Mac</li>
                  </ul>
                </div>
                <div className="flex flex-col">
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
          </li>
          <li className="group hover:cursor-pointer">
            <div className="text-black text-xs">iPad</div>
            <div className="top-[54px] right-0 left-0 z-10 absolute bg-background h-0 group-hover:h-[514px] overflow-hidden transition-all duration-500">
              <div className="flex gap-[88px] mx-auto pt-[40px] pb-16 w-full max-w-[996px]">
                <div className="flex flex-col">
                  <h3 className="mb-[14px] text-[#6e6e73] text-xs">Jelajahi iPad</h3>
                  <ul className="flex flex-col gap-[12px] mb-[30px] font-semibold text-subheading">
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
                <div className="flex flex-col">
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
          </li>
          <li class="text-black text-xs">iPhone</li>
          <li class="text-black text-xs">Watch</li>
          <li class="text-black text-xs">AirPods</li>
          <li class="text-black text-xs">Tv & Rumah</li>
          <li class="text-black text-xs">Hiburan</li>
          <li class="text-black text-xs">Dukungan</li>
          <li class="text-black text-xs">Tempat Membeli</li>
        </ul>
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-[15px] h-[44px]" viewBox="0 0 15 44">
            <path d="M14.298,27.202l-3.87-3.87c0.701-0.929,1.122-2.081,1.122-3.332c0-3.06-2.489-5.55-5.55-5.55c-3.06,0-5.55,2.49-5.55,5.55 c0,3.061,2.49,5.55,5.55,5.55c1.251,0,2.403-0.421,3.332-1.122l3.87,3.87c0.151,0.151,0.35,0.228,0.548,0.228 s0.396-0.076,0.548-0.228C14.601,27.995,14.601,27.505,14.298,27.202z M1.55,20c0-2.454,1.997-4.45,4.45-4.45 c2.454,0,4.45,1.997,4.45,4.45S8.454,24.45,6,24.45C3.546,24.45,1.55,22.454,1.55,20z"></path>
          </svg>
        </div>
      </nav>
      <nav className="flex justify-center gap-x-[44px] py-6 max-w-full" data-aos={props.animation}>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadAirDouble} className="mb-1 w-auto h-[56px]" alt="iPad Pro" />
          <p className="text-xs">iPad Pro</p>
          <p className="font-semibold text-[10px] text-red-apple">Baru</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadAir} className="mb-1 w-auto h-[56px]" alt="iPad Air" />
          <p className="text-xs">iPad Air</p>
          <p className="font-semibold text-[10px] text-red-apple">Baru</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadLarge} className="mb-1 w-auto h-[56px]" alt="iPad" />
          <p className="text-xs">iPad</p>
          <p className="font-semibold text-[10px] text-red-apple">Harga Baru</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadMini} className="mb-1 w-auto h-[56px]" alt="iPad Mini" />
          <p className="text-xs">iPad Mini</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadBandingkan} className="mb-1 w-auto h-[56px]" alt="Bandingkan" />
          <p className="text-xs">Bandingkan</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.applePencil} className="mb-1 w-auto h-[56px]" alt="Apple Pencil" />
          <p className="text-xs">Apple Pencil</p>
          <p className="font-semibold text-[10px] text-red-apple">Baru</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.papanKetik} className="mb-1 w-auto h-[56px]" alt="Papan Ketik" />
          <p className="text-xs">Papan Ketik</p>
          <p className="font-semibold text-[10px] text-red-apple">Harga Baru</p>
        </div>
        <div className="flex flex-col items-center">
          <img src={svgAssets.ipadOs} className="mb-1 w-auto h-[56px]" alt="iPad OS 18" />
          <p className="text-xs">iPad OS 18</p>
          <p className="font-semibold text-[10px] text-red-apple">Pratinjau</p>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
