// A mock implementation of the Kaia MiniDapp SDK to demonstrate integration.
class MockMiniDappSDK {
  private dappName: string;
  private dappId: string;
  private profileCache: { displayName: string, userId: string } | null = null;

  constructor(config: { dappName: string, dappId: string, clientId: string, clientSecret: string }) {
    this.dappName = config.dappName;
    this.dappId = config.dappId;
    console.log(`Mock MiniDapp SDK initialized for "${this.dappName}"`);

    // In a real SDK, initialization would involve more complex authentication.
    // For this mock, we'll just set up a dummy user profile.
    this.profileCache = {
      displayName: 'HackathonJudge',
      userId: 'U1234567890abcdef1234567890abcdef',
    };
  }

  /**
   * Simulates retrieving the user's LINE profile.
   * In a real LIFF app, this would return the actual user's profile.
   */
  async getProfile(): Promise<{ displayName: string, userId: string } | null> {
    console.log('MockSDK: getProfile() called.');
    return this.profileCache;
  }
}


// Configuration for the MiniDapp
const dappId = 'N68c7969c8c15d9156dd6c8b2';
const dappName = 'DeFi Sentinel';
const clientId = process.env.MINI_DAPP_CLIENT_ID || 'MOCK_CLIENT_ID';
const clientSecret = process.env.MINI_DAPP_CLIENT_SECRET || 'MOCK_CLIENT_SECRET';

// Singleton instance of our mock SDK
class SdkService {
  private static instance: MockMiniDappSDK;

  public static getInstance(): MockMiniDappSDK {
    if (!SdkService.instance) {
      SdkService.instance = new MockMiniDappSDK({
        dappId,
        dappName,
        clientId,
        clientSecret,
      });
    }
    return SdkService.instance;
  }
}

export const sdk = SdkService.getInstance();
