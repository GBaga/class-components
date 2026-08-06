import { CACHE_TTL, queryClient } from '../../config/queryConfig';

describe('queryConfig', () => {
  it('exports CACHE_TTL', () => {
    expect(CACHE_TTL).toBeDefined();
    expect(typeof CACHE_TTL).toBe('number');
  });

  it('exports queryClient with correct defaults', () => {
    expect(queryClient).toBeDefined();
    
    const defaults = queryClient.getDefaultOptions();
    expect(defaults.queries?.staleTime).toBe(CACHE_TTL);
    expect(defaults.queries?.gcTime).toBe(CACHE_TTL * 2);
    expect(defaults.queries?.retry).toBe(1);
    expect(defaults.queries?.refetchOnWindowFocus).toBe(false);
  });
});
