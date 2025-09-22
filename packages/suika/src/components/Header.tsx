import './Header.scss';

import type { FC } from 'react';

import ToolBar from './ToolBar';

const Header: FC = () => {
  return (
    <div className="header">
      <ToolBar />
    </div>
  );
};

export default Header;
