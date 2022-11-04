export interface IPaginateResult<T> {
  docs: Array<T>;
  total: number;
  limit: number;
  page?: number;
  pages?: number;
}

export interface IPaginateOptions {
  select?: string | string[];
  sort?: { [p in string]: 'ASC' | 'DESC' | 1 | -1 } | string;
  page?: number;
  limit: number;
  include?: string[];
}

export interface ICountResult {
  count: number;
}
