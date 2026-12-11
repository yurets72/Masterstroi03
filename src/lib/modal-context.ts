import { createContext, useContext } from 'react';

export interface LeadModalState {
  isOpen: boolean;
  formType: 'quiz' | 'project' | 'callback';
  message?: string;
  title?: string;
  buttonLabel?: string;
}

export const LeadModalContext = createContext<
  LeadModalState & {
    open: (formType: LeadModalState['formType'], message?: string, title?: string, buttonLabel?: string) => void;
    close: () => void;
  }
>({
  isOpen: false,
  formType: 'quiz',
  open: () => {},
  close: () => {},
});

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};
