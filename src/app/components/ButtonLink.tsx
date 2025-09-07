import { DoubleRightOutlined } from '@ant-design/icons';
import { Space } from 'antd';
import React from 'react';

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  icon?: boolean;
}

const ButtonLink: React.FC<ButtonLinkProps> = ({
  href,
  children,
  className,
  icon = true,
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`button-gradient ${className}`}
      style={{ width: 'max-content' }}
    >
      <Space>
        {icon && <DoubleRightOutlined />}
        {children}
      </Space>
    </a>
  );
};

export default ButtonLink;
