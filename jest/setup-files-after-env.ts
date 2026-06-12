import { mockNow } from "./constants";

beforeAll(() => {
    jest.useFakeTimers();
})

beforeEach(() => {
    console.log('before setting: ', new Date());
    jest.setSystemTime(mockNow)
    console.log('after setting: ', new Date());
})

afterEach(() => {
  jest.clearAllMocks();
  jest.restoreAllMocks();
});

afterAll(() => {
  jest.useRealTimers();
});