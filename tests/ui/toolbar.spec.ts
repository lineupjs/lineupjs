import { LocalDataProvider } from '../../src/provider';
import { buildNumberColumn, buildStringColumn } from '../../src/builder';
import { toolbarActions } from '../../src/ui/toolbar';
import type { IRankingHeaderContext } from '../../src/ui/interfaces';

function setup() {
  const provider = new LocalDataProvider(
    [
      { a: 'x', b: 1 },
      { a: 'y', b: 2 },
    ],
    [buildStringColumn('a').build([]), buildNumberColumn('b').build([])]
  );
  const ranking = provider.pushRanking();
  const a = provider.push(ranking, provider.getColumns()[0])!;
  const b = provider.push(ranking, provider.getColumns()[1])!;
  return { ranking, a, b };
}

const ctx = { dialogManager: { removeAboveLevel: () => undefined } } as unknown as IRankingHeaderContext;

describe('toolbar sort action', () => {
  it('replaces the sort criteria on plain click', () => {
    const { ranking, a, b } = setup();
    toolbarActions.sort.onClick(a, new MouseEvent('click'), ctx, 0, true);
    toolbarActions.sort.onClick(b, new MouseEvent('click'), ctx, 0, true);
    expect(ranking.getSortCriteria().map((c) => c.col)).toEqual([b]);
  });

  it.each([
    ['ctrl', { ctrlKey: true }],
    ['cmd', { metaKey: true }],
  ])('adds a sort criteria on %s+click', (_, modifier) => {
    const { ranking, a, b } = setup();
    toolbarActions.sort.onClick(a, new MouseEvent('click'), ctx, 0, true);
    toolbarActions.sort.onClick(b, new MouseEvent('click', modifier), ctx, 0, true);
    expect(ranking.getSortCriteria().map((c) => c.col)).toEqual([a, b]);
  });
});

describe('toolbar group action', () => {
  it.each([
    ['ctrl', { ctrlKey: true }],
    ['cmd', { metaKey: true }],
  ])('adds a group criteria on %s+click', (_, modifier) => {
    const { ranking, a, b } = setup();
    toolbarActions.group.onClick(a, new MouseEvent('click'), ctx, 0, true);
    toolbarActions.group.onClick(b, new MouseEvent('click', modifier), ctx, 0, true);
    expect(ranking.getGroupCriteria()).toEqual([a, b]);
  });
});
