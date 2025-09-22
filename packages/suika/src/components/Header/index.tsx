import './style.scss';

import type { FC } from 'react';

import ToolBar from './components/ToolBar';

const Header: FC = () => {
  return (
    <div className="header">
      <ToolBar />
    </div>
  );
};

export default Header;
