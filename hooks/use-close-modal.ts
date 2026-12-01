import { createContext, useContext } from "react";

export const CloseModal = createContext(() => {});

export const useCloseModal = () => useContext(CloseModal);
