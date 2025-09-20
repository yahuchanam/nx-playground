import { Request, Response } from 'express';
import { getPhasesController } from './get-phases';
describe('GetPhases Controller', () => {
  it('should call response.json() method with any array', () => {
    const mockResponse = {
      json: jest.fn(),
    } as unknown as Response;

    getPhasesController({} as Request, mockResponse);

    expect(mockResponse.json).toHaveBeenCalledWith(expect.any(Array));
  });
});
