export interface MockSendContactRequest {
  organizationName: string;
  fullName: string;
  email: string;
  tel: string;
  subject: "website" | "renewal" | "partner" | "other";
  description: string;
}

// eslint-disable-next-line unused-imports/no-unused-vars
export async function mockSendContact(request: MockSendContactRequest) {
  // Delay: 600ms
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    success: true,
  };
}
