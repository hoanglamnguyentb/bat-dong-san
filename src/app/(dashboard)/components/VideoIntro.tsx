import React from 'react';

const VideoIntro = () => {
  return (
    <div
      className="h-min-screen bg-cover bg-center p-16 text-center"
      style={{
        backgroundImage: "url('/images/bg-slide.jpg')",
      }}
    >
      <div className="font-title-2 font-semibold text-[40px] tracking-[1px] text-center text-[#333] leading-[1.3] uppercase">
        Nhà phát triển tiên phong
      </div>
      <h2 className="title-grad f-65 font-title text-[55px] tracking-[1.5px] mx-auto uppercase font-normal max-[768px]:text-center leading-[1.1] bg-[linear-gradient(82.08deg,#653e2c_-5.83%,#c6803b_63.6%,#ecd69f_133.03%)]  bg-clip-text text-transparent">
        dòng bất động sản xa xỉ phẩm
      </h2>
      <p className="text-center text-[#333333] text-[22px] md:text-[25px] 2xl:text-[30px] font-title-2">
        Cung ứng giải pháp nhà ở ưu việt nhất
      </p>
      <div className="mx-auto mt-8 w-9/12">
        <video playsInline autoPlay loop muted>
          <source src="/videos/WEB-NOBLE.mp4" type="video/mp4" />
          Your browser does not support HTML video.
        </video>
      </div>
    </div>
  );
};

export default VideoIntro;
