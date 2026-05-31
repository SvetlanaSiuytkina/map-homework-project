import ErrorRepository from '../ErrorRepository';

let errorReposit;

beforeEach(() => {
  errorReposit = new ErrorRepository();
  errorReposit.addError(404, 'Not Found');
  errorReposit.addError(408, 'Request Timeout'); 
});

test('getting the error text by error code', () => {
  expect(errorReposit.translate(404)).toBe('Not Found');
  expect(errorReposit.translate(408)).toBe('Request Timeout');
});

test('returns "Unknown error" for a non-existent error', () => {
  expect(errorReposit.translate(777)).toBe('Unknown error');
  expect(errorReposit.translate(0)).toBe('Unknown error');
});
