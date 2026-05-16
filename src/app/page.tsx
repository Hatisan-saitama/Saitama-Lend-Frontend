import React from 'react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-gray-900 text-white">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Saitama-Lend Dashboard&nbsp;
          <code className="font-mono font-bold">@AlAfiz</code>
        </p>
      </div>

      <div className="relative flex place-items-center">
        <h1 className="text-5xl font-extrabold tracking-tight">Saitama-Lend DeFi Protocol</h1>
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left gap-8">
        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>User Collateral</h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            $10,450.00 XLM
          </p>
        </div>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>Borrow Limit</h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            $5,225.00 USDC
          </p>
        </div>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>Active Loans</h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            1 Active Loan (1,000 USDC)
          </p>
        </div>
      </div>
    </main>
  );
}
