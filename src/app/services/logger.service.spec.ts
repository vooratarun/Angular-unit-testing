import { TestBed } from '@angular/core/testing';
import { LoggerService } from './logger.service';

describe('LoggerService', () => {

  let service: LoggerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoggerService);
  });

  it('should log the message', () => {

    jest.spyOn(console, 'log').mockImplementation(() => {});

    const message = 'angular unit testing';

    service.log(message);

    expect(console.log).toHaveBeenCalledTimes(1);

    expect(console.log)
      .toHaveBeenCalledWith(`LOGGER LOG:${message}`);
  });
});
