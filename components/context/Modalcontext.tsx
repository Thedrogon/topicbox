"use client";
import React, { createContext, ReactNode, useContext, useState } from 'react'

export type Modaltype = 'login' | 'signup' | null

interface ModalContextType {
    activemodal : Modaltype
    openModal : (type: Exclude<Modaltype, null>) => void
    closeModal: () => void
}
const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({children}: {children: ReactNode}) => {
    const [activemodal, setActivemodal] = useState<Modaltype>(null)
    const openModal = (type: Exclude<Modaltype, null>) => setActivemodal(type);
  const closeModal = () => setActivemodal(null);

  return (
    <ModalContext.Provider value={{ activemodal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
