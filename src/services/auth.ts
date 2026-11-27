export type LoginCredentials = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type RegistrationDetails = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

export type AuthSubmissionResult = {
  authenticated: false;
  message: string;
};

/**
 * Frontend-only integration seam. Replace this stub with the SmartTech API call
 * when a backend is available. This implementation never sends or stores credentials.
 */
export async function submitLogin(
  _credentials: LoginCredentials,
): Promise<AuthSubmissionResult> {
  void _credentials;
  await new Promise((resolve) => window.setTimeout(resolve, 350));
  return {
    authenticated: false,
    message: "Sign in is not connected yet. No credentials were sent.",
  };
}

/**
 * Frontend-only integration seam. Replace this stub with the registration API
 * call when a backend is available. This implementation never sends or stores form data.
 */
export async function submitRegistration(
  _details: RegistrationDetails,
): Promise<AuthSubmissionResult> {
  void _details;
  await new Promise((resolve) => window.setTimeout(resolve, 350));
  return {
    authenticated: false,
    message: "Account creation is not connected yet. No form data was sent.",
  };
}
