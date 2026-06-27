import { Fetcher } from ".";

interface VerifyResponse {
  authenticated: boolean;
  role: string;
}

export const JWTVerify = (token: string): Promise<VerifyResponse> =>
  Fetcher<VerifyResponse>("/api/jwtVerify", {
    headers: {
      Cookie: `token=${token}`,
    },
  });
