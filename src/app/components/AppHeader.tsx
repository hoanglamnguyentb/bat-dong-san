'use client';

import {
  CaretRightOutlined,
  MenuOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { Collapse, Divider, Drawer, Space } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { CollapseProps } from 'antd/lib';
import { useState } from 'react';

const AppHeader = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Trang chủ',
      children: null,
    },
    {
      key: '2',
      label: 'Giới thiệu',
      children: (
        <ul>
          <li>Thư ngỏ</li>
          <li>Tâm sự</li>
          <li>Sứ mệnh</li>
        </ul>
      ),
    },
    {
      key: '3',
      label: 'Dòng Noble Palace',
      children: (
        <ul>
          <li>Noble Palace Tay Ho</li>
          <li>Noble Palace Tay Thang Long</li>
          <li>Noble Palace Long Bien</li>
        </ul>
      ),
    },
    {
      key: '4',
      label: 'Dòng Noble Crystal',
      children: (
        <ul>
          <li>Noble Palace Tay Ho</li>
          <li>Noble Palace Tay Thang Long</li>
          <li>Noble Palace Long Bien</li>
        </ul>
      ),
    },
    {
      key: '5',
      label: 'Tin tức',
      children: <p>Tin tức</p>,
    },
    {
      key: '6',
      label: 'Liên hệ',
      children: <p>Liên hệ</p>,
    },
  ];
  return (
    <>
      <Header
        style={{ display: 'flex', alignItems: 'center', height: 80 }}
        className="!bg-[#3f3f3f]"
      >
        <div className="flex justify-between items-center w-full">
          <img src="/images/LOGO-FULL-GOLD.png" className="max-w-[80px]"></img>
          <div>
            <Space>
              <img src="/images/vn.png" className="w-[22px]"></img>
              <img src="/images/gb.png" className="w-[22px]"></img>
              <MenuOutlined
                className="!text-white text-xl cursor-pointer"
                onClick={showDrawer}
              />
            </Space>
          </div>
        </div>
      </Header>
      <Drawer
        closable={false}
        onClose={onClose}
        open={open}
        styles={{
          content: {
            background:
              'linear-gradient(198.87deg, #653e2cd9 0.67%, #c6803bd9 40.17%, #ecd69fd9 79.67%)',
            color: 'white',
          },
        }}
      >
        <div>
          <Collapse
            ghost
            expandIcon={({ isActive }) => (
              <CaretRightOutlined
                style={{ fontSize: 16, color: 'white' }}
                rotate={isActive ? 90 : 0}
              />
            )}
          >
            <Collapse.Panel
              header={
                <div
                  onClick={onClose}
                  className="cursor-pointer text-white uppercase"
                >
                  Trang chủ
                </div>
              }
              key="1"
              showArrow={false}
            />
            <Divider className="!m-0 opacity-20" />
            <Collapse.Panel
              header={
                <div className="cursor-pointer text-white uppercase">
                  Giới thiệu
                </div>
              }
              key="2"
            >
              <ul className="text-right text-white">
                <li>Thư ngỏ</li>
                <li>Tâm sự</li>
                <li>Sứ mệnh</li>
              </ul>
            </Collapse.Panel>
            <Divider className="!m-0 opacity-20" />
            <Collapse.Panel
              header={
                <div className="cursor-pointer text-white uppercase">
                  Dòng Noble Palace
                </div>
              }
              key="3"
            >
              <ul>
                <li>Noble Palace Tây Hồ</li>
                <li>Noble Palace Thăng Long</li>
                <li>Noble Palace Long Biên</li>
              </ul>
            </Collapse.Panel>
            <Divider className="!m-0 opacity-20" />
            <Collapse.Panel
              header={
                <div className="cursor-pointer text-white uppercase">
                  Dòng Noble Crystal
                </div>
              }
              key="4"
            >
              <ul>
                <li>Noble Palace Tây Hồ</li>
                <li>Noble Palace Thăng Long</li>
                <li>Noble Palace Long Biên</li>
              </ul>
            </Collapse.Panel>
            <Divider className="!m-0 opacity-20" />
            <Collapse.Panel
              header={
                <div
                  onClick={onClose}
                  className="cursor-pointer text-white uppercase"
                >
                  Tin tức
                </div>
              }
              key="5"
              showArrow={false}
            />
            <Divider className="!m-0 opacity-20" />
            <Collapse.Panel
              header={
                <div
                  onClick={onClose}
                  className="cursor-pointer text-white uppercase"
                >
                  Liên hệ
                </div>
              }
              key="6"
              showArrow={false}
            />
          </Collapse>
        </div>
      </Drawer>
    </>
  );
};

export default AppHeader;
