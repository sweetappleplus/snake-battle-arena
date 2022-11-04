export const parseUrlToDomain = (url?: string): string => url?.replace(/^\w+:\/+|:\d+/g, '') || '';

export const stringToBoolean = (value: string) => {
  switch (value) {
    case 'true':
      return true;
    case 'false':
      return false;
    default:
      return value;
  }
};
