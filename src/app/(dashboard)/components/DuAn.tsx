'use client';
import React, { useState } from 'react';
import { Carousel, Col, Row } from 'antd';
import ButtonLink from '@/app/components/ButtonLink';

const DuAn = () => {
  // Lưu trạng thái Col mở rộng per Row
  const [hoveredColPerRow, setHoveredColPerRow] = useState<{
    [rowIndex: number]: number;
  }>({
    0: 1, // Row đầu tiên, Col giữa mặc định mở rộng
  });

  const projects = [
    {
      title: 'Noble Palace \n Tay Thang Long',
      address: 'X. Ô Diên, TP. Hà Nội',
      img: '/images/Banner-1-TV.jpg',
      status: 'Đang mở bán',
    },
    {
      title: 'Noble Palace \n Tay Thang Long',
      address: 'X. Ô Diên, TP. Hà Nội',
      img: '/images/Banner-1-TV.jpg',
      status: 'Đang mở bán',
    },
    {
      title: 'Noble Palace \n Tay Thang Long',
      address: 'X. Ô Diên, TP. Hà Nội',
      img: '/images/Banner-1-TV.jpg',
      status: 'Đang mở bán',
    },
  ];

  // Tính class Col dựa vào hover của Row
  const getColClass = (rowIndex: number, colIndex: number) => {
    const activeIndex = hoveredColPerRow[rowIndex];
    return activeIndex === colIndex
      ? 'w-1/2 transition-all duration-500 ease-in-out'
      : 'w-1/4 transition-all duration-500 ease-in-out';
  };

  return (
    <div
      className="h-min-screen bg-cover bg-center p-16"
      style={{ backgroundImage: "url('/images/bg-moi.png')" }}
    >
      {/* Header */}
      <div className="relative z-[2]">
        <div
          data-aos="fade-right"
          className="text-white relative pl-[8%] md:pl-[16%] tracking-[0.02em] leading-[1.2] text-[25px]"
        >
          Mở ra
          <span className="tracking-[1.4px] bg-gradient-text text-[60px] uppercase ml-2">
            kỷ nguyên mới
          </span>
        </div>
        <div
          data-aos="fade-left"
          className="text-white relative md:pl-[32%] md:mt-[-1.5vw] max-[768px]:text-center max-[768px]:mt-[10px] tracking-[0.02em] leading-[1.2] text-[25px]"
        >
          của những bất động sản
          <span className="tracking-[1.4px] bg-gradient-text text-[60px] uppercase ml-2">
            TIÊN PHONG
          </span>
        </div>
      </div>

      {/* Carousel */}
      <div className="mt-8 h-[36vw]">
        <Carousel dotPosition="bottom">
          <div>
            <Row gutter={16}>
              {projects.map((project, colIndex) => {
                const rowIndex = 0; // ví dụ đây là Row đầu tiên, nếu có nhiều Row thì tăng index
                return (
                  <Col
                    key={colIndex}
                    className={getColClass(rowIndex, colIndex)}
                    onMouseEnter={() =>
                      setHoveredColPerRow((prev) => ({
                        ...prev,
                        [rowIndex]: colIndex,
                      }))
                    }
                  >
                    <div
                      className="bg-cover bg-center h-[36vw] relative"
                      style={{ backgroundImage: `url('${project.img}')` }}
                    >
                      <div className="absolute right-0 top-[30px] w-[130px] text-white px-5 py-1.5 font-semibold text-[15px] uppercase grad">
                        {project.status}
                      </div>

                      <div className="absolute left-0 bottom-[100px] md:bottom-[30px] px-5 text-white z-3 flex items-center w-full h-[100px]">
                        <div className="grow w-full">
                          <h3
                            style={{ width: 'max-content' }}
                            className="font-normal leading-[1.2] uppercase text-[20px] md:text-[20px] xl:text-[25px] 2xl:text-[30px] whitespace-pre-line transition-all duration-500 ease-in-out"
                          >
                            {project.title}
                          </h3>
                          <div className="flex items-center justify-start mt-2.5">
                            <img
                              src="https://noble.vn/wp-content/themes/theme_ode/frontend/img/address-da.png"
                              className="w-[20px] h-auto mr-5"
                            />
                            {project.address}
                          </div>
                        </div>

                        <div className="shrink-0 w-[150px]">
                          {hoveredColPerRow[rowIndex] === colIndex && (
                            <ButtonLink
                              href="/google.com"
                              icon={false}
                              className={`transition-opacity duration-1000 ease-in-out ${
                                hoveredColPerRow[rowIndex] === colIndex
                                  ? 'opacity-100'
                                  : 'opacity-0 pointer-events-none'
                              }`}
                            >
                              Tìm hiểu dự án
                            </ButtonLink>
                          )}
                        </div>
                      </div>
                    </div>
                  </Col>
                );
              })}
            </Row>
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default DuAn;
