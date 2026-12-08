export type RegisterResponse = {
  success: boolean;
  message?: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type ResetPassowrdPayload = {
  newPassword: string;
};

export class RegisterError extends Error {
  constructor(message: string) {
    super(message);

    this.name = 'RegisterError';
  }
}

export type UpdateNameEmailPayload = {
  firstName: string;
  lastName: string;
  email: string;
};