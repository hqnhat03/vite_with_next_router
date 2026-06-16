export const ROUTERS = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  ATTEMPTS: "/attempts",
  MOCK_TESTS: "/mock-tests",
  MOCK_TEST_DETAIL: "/mock-tests/:id",
  NOT_FOUND: "/404",
} as const;

export const STORAGE_VAR = {
  USER_EMAIL: "luyen-thi-user-email",
  USER_TOKEN: "luyen-thi-user-token",
  USER: "luyen-thi-user",
} as const;
