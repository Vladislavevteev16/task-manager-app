import { v4 as uuid } from "uuid";

type LoginResponse = {
  token: string;
};

export type MockResponse = {
  data: LoginResponse;
};

const RESPONSE_DELAY = 2000;

const mockLogin = (): Promise<MockResponse> =>
  new Promise((res) => {
    setTimeout(() => res({ data: { token: uuid() } }), RESPONSE_DELAY);
  });

export const requestAuth = {
  login: () => mockLogin(),
};
