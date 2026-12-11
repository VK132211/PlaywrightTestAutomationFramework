export interface LoginData {
  emailAddress: string;
  password: string;
}

export interface AccountCredentials {
  email: string;
  password: string;
}

export type AccountType = 'validUser' | 'invalidUser' | 'adminUser';
export type AccountFixture = Record<AccountType, AccountCredentials>;
