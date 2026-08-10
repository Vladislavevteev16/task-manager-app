import { createPortal } from "react-dom";
import { useAppDispatch, useAppSelector } from "../../../redux/store/hooks";

import {
  closeCreateModal,
  selectIsOpenCreateModal,
} from "../../../redux/slices/uiSlice";

import s from "./ModalWrapper.module.css";

type ModalWrapperProps = {
  children: React.ReactNode;
};

export const ModalWrapper: React.FC<ModalWrapperProps> = ({ children }) => {
  const dispatch = useAppDispatch();

  const modalRoot = document.getElementById("modal");

  const isOpen = useAppSelector(selectIsOpenCreateModal);

  const handleCloseModal = () => dispatch(closeCreateModal());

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
