import {errorMessages, validationErrors} from '../../constants';
import {StringValidator} from './stringValidator';

export class PasswordValidator extends StringValidator {
  constructor(repeatPassword?: string) {
    super({
      minLength: {
        value: 8,
        message: validationErrors.PASSWORD_TOO_SHORT(8),
      },
      maxLength: {
        value: 24,
        message: validationErrors.PASSWORD_TOO_LONG(24),
      },
      regex: {
        value: /^[a-zA-Z0-9!@#$%^&*()_+\-=]+$/,
        message: validationErrors.PASSWORD_INVALID,
      },
    });
    if (typeof repeatPassword !== 'undefined') {
      this.addRule({
        validate: value => value === repeatPassword,
        message: errorMessages.PASSWORD_NOT_MATCH,
      });
    }
  }
}
