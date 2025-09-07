import ButtonLink from '@/app/components/ButtonLink';
import { Carousel, Image } from 'antd';
import React from 'react';

const contentStyle: React.CSSProperties = {
  height: '160px',
  color: '#fff',
  lineHeight: '160px',
  textAlign: 'center',
  background: '#364d79',
};

const Banner = () => {
  return (
    <div>
      <Carousel dotPosition="right">
        <div>
          <div className="h-screen relative">
            <Image src="/images/Banner-1-TV.jpg" preview={false}></Image>
            <div className="bg-gradient-to-r from-[#653e2ccf] via-[#c6803bd1] via-[70%] to-[#ecd69f00] absolute left-0 bottom-20 py-3 px-32 text-white">
              <h3 className="text-[20px] md:text-[25px] xl:text-[30px] font-normal tracking-[1px] relative">
                NOBLE PALACE TAY THANG LONG
              </h3>
              <div className="font-title text-[16px] relative font-light">
                Bộ sưu tập Sky Villas Branded Residences phiên bản giới hạn đầu
                tiên tại Tây Hồ Tây
              </div>
            </div>
            <div className="absolute right-24 bottom-20">
              <ButtonLink href="/google">Tìm hiểu dự án</ButtonLink>
            </div>
          </div>
        </div>
        <div>
          <div className="h-screen">
            <Image src="/images/Banner-1-TV.jpg" preview={false}></Image>
          </div>
        </div>
        <div>
          <div className="h-screen">
            <Image src="/images/Banner-1-TV.jpg" preview={false}></Image>
          </div>
        </div>
        <div>
          <div className="h-screen">
            <Image src="/images/Banner-1-TV.jpg" preview={false}></Image>
          </div>
        </div>
        <div>
          <div className="h-screen">
            <Image src="/images/Banner-5-TV.jpg" preview={false}></Image>
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;
