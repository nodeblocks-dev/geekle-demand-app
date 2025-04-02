import {validationErrors} from '../../constants';
import {Validator} from '.';

type StringValidatorOptions = {
  minLength?: number | {value: number; message?: string};
  maxLength?: number | {value: number; message?: string};
  regex?: RegExp | {value: RegExp; message?: string};
};

export class StringValidator extends Validator<string> {
  constructor(options: StringValidatorOptions) {
    const rules = [];

    if (options.minLength) {
      const minLength = typeof options.minLength === 'number' ? options.minLength : options.minLength.value;
      const minLengthMessage =
        typeof options.minLength !== 'number' && options.minLength.message
          ? options.minLength.message
          : validationErrors.STRING_TOO_SHORT(minLength);

      rules.push({
        validate: (value: string) => value.length >= minLength,
        message: minLengthMessage,
      });
    }

    if (options.maxLength) {
      const maxLength = typeof options.maxLength === 'number' ? options.maxLength : options.maxLength.value;
      const maxLengthMessage =
        typeof options.maxLength !== 'number' && options.maxLength.message
          ? options.maxLength.message
          : validationErrors.STRING_TOO_LONG(maxLength);

      rules.push({
        validate: (value: string) => value.length <= maxLength,
        message: maxLengthMessage,
      });
    }

    if (options.regex) {
      const regex = options.regex instanceof RegExp ? options.regex : options.regex.value;
      const regexMessage =
        !(options.regex instanceof RegExp) && options.regex.message
          ? options.regex.message
          : validationErrors.INVALID_STRING;

      rules.push({
        validate: (value: string) => regex.test(value),
        message: regexMessage,
      });
    }

    super(rules);
  }
}
