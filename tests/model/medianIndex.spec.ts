import { medianIndex } from '../../src/model/internalNumber';
import type { IDataRow, INumberColumn } from '../../src/model';

function numberColumn(): INumberColumn {
  return { getNumber: (row: IDataRow) => (row.v == null ? Number.NaN : row.v) } as unknown as INumberColumn;
}

function rows(values: (number | null)[]): IDataRow[] {
  return values.map((v, i) => ({ i, v }));
}

describe('medianIndex', () => {
  it('returns the median row', () => {
    const data = rows([5, 1, 3]);
    expect(medianIndex(data, numberColumn())).toEqual({ index: 2, row: data[2] });
  });

  it('ignores missing values', () => {
    const data = rows([null, 4, null, 2, 8]);
    expect(medianIndex(data, numberColumn())).toEqual({ index: 1, row: data[1] });
  });

  it('falls back to the first row if all values are missing', () => {
    const data = rows([null, null]);
    expect(medianIndex(data, numberColumn())).toEqual({ index: 0, row: data[0] });
  });
});
