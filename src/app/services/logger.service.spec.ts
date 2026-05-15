import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LoggerService } from './logger.service';

describe('LoggerService', () => {
  let service: LoggerService;

  beforeEach(() => {
    service = new LoggerService();
  });

  it('should log the message', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const message = 'angular unit testing';

    service.log(message);

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(`LOGGER LOG:${message}`);
  });
});
