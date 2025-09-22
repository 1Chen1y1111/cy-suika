import './style.scss';

import classNames from 'classnames';
import type { FC } from 'react';

interface IToolBtn {
  className?: string;
  onClick: () => void;
  tooltipContent: string;
  children: React.ReactNode;
}

const ToolBtn: FC<IToolBtn> = ({
  children,
  onClick,
  className,
  tooltipContent,
}) => {
  return (
    <div
      className={classNames('tool-btn', className)}
      onClick={() => {
        onClick();
      }}
    >
      {children}
      <div className="tooltip">{tooltipContent}</div>
    </div>
  );
};

export default ToolBtn;
