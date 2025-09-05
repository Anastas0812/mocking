/* eslint-env jest */
import getLevel from "../mocks.js";
import fetchData from "../http.js";
jest.mock('../http');

describe('getLevel', () => {
  it('status ok', () => {
    fetchData.mockReturnValue({
      status: 'ok',
      level: 5,
    });

    const result = getLevel(25);
    expect(result).toBe(`Ваш текущий уровень: 5`);
    expect(fetchData).toHaveBeenCalledWith('https://server/user/25')
  });
  it('status not ok, error', () => {
    fetchData.mockReturnValue({
      status: 'error'
    });

    const result = getLevel(149);
    expect(result).toBe('Информация об уровне временно недоступна');
    expect(fetchData).toHaveBeenCalledWith('https://server/user/149')
  });
});

describe('fetchData error without mock', () => {
  beforeAll(() => {
    jest.unmock('../http');
  });
  it('throw error', () => {
    const realFetchData = jest.requireActual('../http').default;
    expect(() => realFetchData('https://test.com')).toThrow('Mock this!');
  });
});