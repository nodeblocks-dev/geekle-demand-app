/**
 * Utility function for conditionally joining Tailwind CSS class names together
 *
 * @param classes - Array of class strings or objects with boolean conditions
 * @returns Combined class string with no extra spaces
 *
 * @example
 * // Basic usage with strings
 * cx('text-red-500', 'font-bold') // => 'text-red-500 font-bold'
 *
 * // With conditional classes
 * cx('text-white', isError && 'bg-red-500', !isError && 'bg-blue-500')
 * // => 'text-white bg-red-500' or 'text-white bg-blue-500'
 *
 * // With object syntax
 * cx('text-white', { 'bg-red-500': isError, 'bg-blue-500': !isError })
 * // => 'text-white bg-red-500' or 'text-white bg-blue-500'
 */
export function cx(...classes: (string | boolean | undefined | null | {[key: string]: boolean})[]): string {
  return classes
    .flat()
    .filter(Boolean)
    .map(entry => {
      if (typeof entry === 'string') return entry;
      if (entry && typeof entry === 'object') {
        return Object.entries(entry)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key)
          .join(' ');
      }
      return '';
    })
    .join(' ')
    .trim();
}

export default cx;
