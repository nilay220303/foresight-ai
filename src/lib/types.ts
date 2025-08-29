export type FormState<T = any> = {
  message: string;
  data?: T;
  errors?: {
    [key: string]: string[] | undefined;
  } & {
    _form?: string[];
  }
};
