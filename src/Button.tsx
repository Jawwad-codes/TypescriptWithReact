/** @format */

import React, { type FC } from "react";
interface ButtonProps {
  label: string;
  onclick: () => void;
  disable?: boolean;
}
const Button: FC<ButtonProps> = ({ label, onclick, disable }) => {
  return (
    <button disabled={disable} onClick={onclick}>
      {label}
    </button>
  );
};

export default Button;
