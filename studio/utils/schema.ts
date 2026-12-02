import { upperCaseWords } from './strings';

type RadioListItem = string | { title: string; value: string };

export const createRadioListLayout = (items: RadioListItem[], options?: Record<string, unknown>) => {
  const list = items.map((item) => {
    if (typeof item === 'string') {
      return {
        title: upperCaseWords(item.replace('-', ' ')),
        value: item,
      };
    }
    return item;
  });

  return {
    layout: 'radio',
    list,
    ...options,
  };
};
