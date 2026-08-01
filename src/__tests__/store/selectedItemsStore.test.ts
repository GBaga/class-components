import { useSelectedItemsStore } from '../../store/selectedItemsStore';
import type { SWCharacter } from '../../types';

const mockCharacter1: SWCharacter = {
  name: 'Luke Skywalker',
  height: '172',
  mass: '77',
  hair_color: 'blond',
  skin_color: 'fair',
  eye_color: 'blue',
  birth_year: '19BBY',
  gender: 'male',
  url: 'https://swapi.dev/api/people/1/',
  homeworld: 'url',
  films: [],
  species: [],
  vehicles: [],
  starships: [],
  created: '',
  edited: '',
};

const mockCharacter2: SWCharacter = {
  name: 'Darth Vader',
  height: '202',
  mass: '136',
  hair_color: 'none',
  skin_color: 'white',
  eye_color: 'yellow',
  birth_year: '41.9BBY',
  gender: 'male',
  url: 'https://swapi.dev/api/people/4/',
  homeworld: 'url',
  films: [],
  species: [],
  vehicles: [],
  starships: [],
  created: '',
  edited: '',
};

describe('useSelectedItemsStore', () => {
  beforeEach(() => {
    // Reset the store before each test
    useSelectedItemsStore.setState({
      selectedItems: new Map(),
    });
  });

  it('should start with an empty selection', () => {
    const { selectedItems } = useSelectedItemsStore.getState();
    expect(selectedItems.size).toBe(0);
  });

  it('should add an item when toggleItem is called with a new item', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);

    const { selectedItems } = useSelectedItemsStore.getState();
    expect(selectedItems.size).toBe(1);
    expect(selectedItems.get(mockCharacter1.url)).toEqual(mockCharacter1);
  });

  it('should remove an item when toggleItem is called with an already selected item', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);
    toggleItem(mockCharacter1);

    const { selectedItems } = useSelectedItemsStore.getState();
    expect(selectedItems.size).toBe(0);
  });

  it('should handle multiple items independently', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);
    toggleItem(mockCharacter2);

    const { selectedItems } = useSelectedItemsStore.getState();
    expect(selectedItems.size).toBe(2);
    expect(selectedItems.has(mockCharacter1.url)).toBe(true);
    expect(selectedItems.has(mockCharacter2.url)).toBe(true);
  });

  it('should correctly report isSelected for selected items', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);

    const { isSelected } = useSelectedItemsStore.getState();
    expect(isSelected(mockCharacter1.url)).toBe(true);
    expect(isSelected(mockCharacter2.url)).toBe(false);
  });

  it('should clear all selections when unselectAll is called', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);
    toggleItem(mockCharacter2);

    expect(useSelectedItemsStore.getState().selectedItems.size).toBe(2);

    const { unselectAll } = useSelectedItemsStore.getState();
    unselectAll();

    expect(useSelectedItemsStore.getState().selectedItems.size).toBe(0);
  });

  it('should create a new Map reference on toggleItem (immutability)', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    const before = useSelectedItemsStore.getState().selectedItems;

    toggleItem(mockCharacter1);

    const after = useSelectedItemsStore.getState().selectedItems;
    expect(before).not.toBe(after);
  });

  it('should create a new Map reference on unselectAll (immutability)', () => {
    const { toggleItem } = useSelectedItemsStore.getState();
    toggleItem(mockCharacter1);

    const before = useSelectedItemsStore.getState().selectedItems;

    const { unselectAll } = useSelectedItemsStore.getState();
    unselectAll();

    const after = useSelectedItemsStore.getState().selectedItems;
    expect(before).not.toBe(after);
  });
});
