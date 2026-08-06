export const characterKeys = {
  all: ['characters'] as const,
  lists: () => [...characterKeys.all, 'list'] as const,
  list: (searchTerm: string, page: number) => [...characterKeys.lists(), { searchTerm, page }] as const,
  details: () => [...characterKeys.all, 'detail'] as const,
  detail: (id: string | number) => [...characterKeys.details(), id] as const,
};
