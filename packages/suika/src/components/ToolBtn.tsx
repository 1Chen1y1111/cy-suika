import './ToolBtn.scss';

import classNames from 'classnames';
import type { FC } from 'react';

interface IToolBtn {
  className?: string;
  onClick: () => void;
  children: React.ReactNode;
}

const ToolBtn: FC<IToolBtn> = ({ children, onClick, className }) => {
  return (
    <div
      className={classNames('tool-btn', className)}
      onClick={() => {
        onClick();
      }}
    >
      {children}
    </div>
  );
};

export default ToolBtn;
