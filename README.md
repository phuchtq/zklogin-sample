# zklogin-demo

Minimal React + TypeScript demo showing:
- Connect with Google (zkLogin) — OAuth -> JWT -> derive zkLogin address (demo with dummy salt)
- Connect Wallet — using @mysten/dapp-kit ConnectButton for standard Sui wallets

## Setup

1. Install:
   ```bash
   npm install
   ```

2. Run dev server:
   ```bash
   npm run dev
   ```

3. Replace the sample Google Client ID in `src/App.tsx` with your real Google OAuth Web Client ID.

## Notes

- This demo uses a dummy salt (hardcoded). For real zkLogin flows you must call a salt server and a proving service.
- The zkLogin SDK imports assume `@mysten/sui` exports `zklogin` helpers; check your installed SDK docs if APIs differ.
