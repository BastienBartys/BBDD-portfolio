import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ icon, children, className, ...props }) => (
  <button
    className={`flex items-center gap-1 p-2 rounded-lg bg-white/40 shadow-inset-neutral font-sans leading-[20px] text-black/60 ${className || ""}`}
    {...props}
  >
    {icon && <span className="w-5 h-5 flex items-center">{icon}</span>}
    <span>{children}</span>
  </button>
);

export default Button;