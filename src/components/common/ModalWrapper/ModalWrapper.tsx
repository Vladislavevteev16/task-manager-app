import { createPortal } from "react-dom";

import s from "./ModalWrapper.module.css";

type ModalWrapperProps = {
  isOpen: boolean;
  handleCloseModal: () => void;
  children: React.ReactNode;
};

export const ModalWrapper: React.FC<ModalWrapperProps> = ({
  isOpen,
  children,
  handleCloseModal,
}) => {
  const modalRoot = document.getElementById("modal");

  const stopPropagation = (e: React.MouseEvent<HTMLDivElement>): void =>
    e.stopPropagation();

  if (!isOpen || !modalRoot) return null;

  return createPortal(
    <div className={s.overlay} onClick={handleCloseModal}>
      <div className={s.container} onClick={stopPropagation}>
        {children}
      </div>
    </div>,
    modalRoot,
  );
};
