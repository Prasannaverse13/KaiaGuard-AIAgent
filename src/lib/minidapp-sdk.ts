'use server';

// import { MiniDapp } from '@kaia/minidapp-sdk';

const dappId = 'N68c7969c8c15d9156dd6c8b2';
const dappName = 'DeFi Sentinel';
const clientId = process.env.MINI_DAPP_CLIENT_ID!;
const clientSecret = process.env.MINI_DAPP_CLIENT_SECRET!;

class SdkService {
  private static instance: any; // MiniDapp;

  public static getInstance(): any /* MiniDapp */ {
    if (!SdkService.instance) {
      // SdkService.instance = new MiniDapp({
      //   dappId,
      //   dappName,
      //   clientId,
      //   clientSecret,
      // });
      console.log('MiniDapp SDK would be initialized here.');
    }
    return SdkService.instance;
  }
}

export const sdk = SdkService.getInstance();
