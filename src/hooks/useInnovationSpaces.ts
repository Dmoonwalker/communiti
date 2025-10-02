import { useMemo } from 'react';
import { InnovationSpacesViewModel } from '../viewmodels/InnovationSpacesViewModel';

// Global instance of the ViewModel
let viewModelInstance: InnovationSpacesViewModel | null = null;

export function useInnovationSpaces(): InnovationSpacesViewModel {
  return useMemo(() => {
    if (!viewModelInstance) {
      viewModelInstance = new InnovationSpacesViewModel();
    }
    return viewModelInstance;
  }, []);
}
