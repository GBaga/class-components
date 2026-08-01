import { create } from 'zustand';
import type { SWCharacter } from '../types';

interface SelectedItemsState {
  selectedItems: Map<string, SWCharacter>;
  toggleItem: (character: SWCharacter) => void;
  unselectAll: () => void;
  isSelected: (url: string) => boolean;
}

export const useSelectedItemsStore = create<SelectedItemsState>((set, get) => ({
  selectedItems: new Map<string, SWCharacter>(),

  toggleItem: (character: SWCharacter) => {
    const current = get().selectedItems;
    const next = new Map(current);
    if (next.has(character.url)) {
      next.delete(character.url);
    } else {
      next.set(character.url, character);
    }
    set({ selectedItems: next });
  },

  unselectAll: () => {
    set({ selectedItems: new Map<string, SWCharacter>() });
  },

  isSelected: (url: string) => {
    return get().selectedItems.has(url);
  },
}));
