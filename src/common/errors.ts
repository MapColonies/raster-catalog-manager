import { NotFoundError } from '@map-colonies/error-types';

export class EntityNotFound extends NotFoundError {
  public constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, EntityNotFound.prototype);
  }
}
