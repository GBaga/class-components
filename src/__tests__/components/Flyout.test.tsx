import { render, screen, fireEvent } from '@testing-library/react';
import Flyout from '../../components/Flyout';
import { useSelectedItemsStore } from '../../store/selectedItemsStore';
import { downloadCsv } from '../../utils/downloadCsv';
import type { SWCharacter } from '../../types';

vi.mock('../../utils/downloadCsv', () => ({
  downloadCsv: vi.fn(),
}));

const mockCharacter: SWCharacter = {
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
  edited: ''
};

describe('Flyout', () => {
  beforeEach(() => {
    useSelectedItemsStore.setState({ selectedItems: new Map() });
    vi.clearAllMocks();
  });

  it('does not render when no items are selected', () => {
    const { container } = render(<Flyout />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders when items are selected and shows correct count', () => {
    useSelectedItemsStore.setState({
      selectedItems: new Map([
        [mockCharacter.url, mockCharacter],
        ['url2', { ...mockCharacter, url: 'url2', name: 'Leia' }]
      ])
    });

    render(<Flyout />);
    expect(screen.getByTestId('flyout')).toBeInTheDocument();
    expect(screen.getByText('2 items selected')).toBeInTheDocument();
  });

  it('calls unselectAll when Unselect all button is clicked', () => {
    useSelectedItemsStore.setState({
      selectedItems: new Map([[mockCharacter.url, mockCharacter]])
    });

    render(<Flyout />);
    fireEvent.click(screen.getByText('Unselect all'));

    expect(useSelectedItemsStore.getState().selectedItems.size).toBe(0);
  });

  it('calls downloadCsv with selected items when Download is clicked', () => {
    const selectedItems = new Map([[mockCharacter.url, mockCharacter]]);
    useSelectedItemsStore.setState({ selectedItems });

    render(<Flyout />);
    fireEvent.click(screen.getByText('Download'));

    expect(downloadCsv).toHaveBeenCalledTimes(1);
    expect(downloadCsv).toHaveBeenCalledWith(selectedItems);
  });
});
