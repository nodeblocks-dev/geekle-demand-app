export function extractParams<T>(path: string, pattern: string): T {
  const patternSplit = pattern.split('/');
  const keys: string[] = [];
  const regexParts = patternSplit.map(part => {
    if (part.startsWith(':')) {
      keys.push(part.slice(1));
      return `(?<${part.slice(1)}>[^/]+)`;
    }
    return part;
  });
  const regex = new RegExp(`^${regexParts.join('/')}$`);

  const match = regex.exec(path);

  return (match ? match.groups : {}) as T;
}

export function convertPatternToRegex(pattern: string) {
  const regexParts = pattern.split('/').map(part => {
    if (part.startsWith(':')) {
      return `(?<${part.slice(1)}>[^/]+)`;
    }
    return part;
  });
  return new RegExp(`^${regexParts.join('/')}$`);
}

export function isPathMatchingPattern(path: string, pattern: string) {
  const convertedPattern = convertPatternToRegex(pattern);
  return convertedPattern.test(path);
}
