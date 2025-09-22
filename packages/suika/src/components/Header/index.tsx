import './style.scss';

import type { FC } from 'react';

import Title from './components/Title';
import ToolBar from './components/ToolBar';

const Header: FC = () => {
  return (
    <div className="header">
      <ToolBar />
      <Title />
    </div>
  );
};

export default Header;
