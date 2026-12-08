export interface User {
  id?: string;
  name?: string;
  lastName?: string;
  email?: string;
  role?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CurrentUserResult =
  | { data: User; error: null }
  | { data: null; error: Error };
