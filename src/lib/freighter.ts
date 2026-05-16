// Basic Stellar wallet connection boilerplate for Freighter

export const isFreighterInstalled = (): boolean => {
  return typeof window !== 'undefined' && !!(window as any).freighter;
};

export const connectWallet = async (): Promise<string | null> => {
  if (!isFreighterInstalled()) {
    alert('Please install Freighter Wallet');
    return null;
  }
  
  try {
    const { requestAccess } = (window as any).freighter;
    const publicKey = await requestAccess();
    return publicKey;
  } catch (error) {
    console.error('Error connecting to Freighter', error);
    return null;
  }
};
