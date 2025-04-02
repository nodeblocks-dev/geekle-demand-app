type IInvalidResult = {
  isValid: false;
  errors: string[];
};
type IValidResult = {
  isValid: true;
};
type IValidatorResult = IInvalidResult | IValidResult;

interface IValidator<T> {
  validate(value: T): IValidatorResult;
}

interface IValidatorRule<T> {
  validate: (value: T) => boolean;
  message: string;
}

export class Validator<T> implements IValidator<T> {
  private rules: IValidatorRule<T>[] = [];

  constructor(rules: IValidatorRule<T>[]) {
    this.rules = rules;
  }

  validate(value: T): IValidatorResult {
    const errors = this.rules.filter(rule => !rule.validate(value)).map(rule => rule.message);

    return errors.length === 0 ? {isValid: true} : {isValid: false, errors};
  }

  addRule(rule: IValidatorRule<T>) {
    this.rules.push(rule);
  }
}
