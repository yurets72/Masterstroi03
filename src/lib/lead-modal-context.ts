import { createContext, useContext } from 'react';
import type { LeadModalState } from '@/lib/modal-context';

export interface LeadModalContextValue extends LeadModalState {
  open: (formType: LeadModalState['formType'], message?: string, title?: string, buttonLabel?: string) => void;
  close: () => void;
}

export const LeadModalContext = createContext<LeadModalContextValue>({
  isOpen: false,
  formType: 'quiz',
  open: () => {},
  close: () => {},
});

export function useLeadModal() {
  return useContext(LeadModalContext);
}
