# _QCheck - Decentralized Medicine Verification Protocol_

_QCheck_ is a decentralized medicine verification protocol built on Ethereum.

- **On-chain registration**: Each medicine batch is registered on-chain through a smart contract written in Solidity.
- **Unique QR codes**: When a manufacturer creates a product, a unique QR code is generated and permanently recorded on Ethereum.
- **Supply chain audit trail**: Every step in the supply chain updates the blockchain record, creating a tamper-proof public audit trail.
- **Wallet-free verification**: Consumers can verify products by scanning a QR code — no MetaMask or wallet required.

---

## _Features_

- _QR Code Authentication_: Each medicine product has a unique QR code that can be scanned or clicked to instantly verify its authenticity.
- _Blockchain Transparency_: QCheck leverages the Ethereum blockchain to record every step of the supply chain in a tamper-proof, decentralized manner.
- _Real-Time Tracking_: Track medicines from manufacturer to end consumer in real-time, providing transparency and enhanced security in the distribution chain.
- _Anti-Counterfeit Protection_: By recording all interactions on the blockchain, QCheck minimizes the risk of counterfeit products entering the supply chain.

---

## _Tech Stack_

- _Frontend_: [Next.js](https://nextjs.org/) - A React framework for fast, server-side rendering and easy routing.
- _Blockchain_: [Ethereum](https://ethereum.org/en/) - A decentralized platform for smart contracts.
- _Smart Contracts_: [Solidity](https://soliditylang.org/) - A contract-oriented programming language used for implementing smart contracts.
- _Web3 Integration_: [Ethers.js](https://docs.ethers.io/v5/) - A library for interacting with the Ethereum blockchain and smart contracts.
- _QR Code Generation_: Used to assign unique codes to medicines for authentication.

---

## _Installation_

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up the environment variables in a `.env.local` file (see `.env.local.example` or project docs for required variables).

3. Deploy the smart contract using Hardhat or Truffle (optional — the app includes a demo mode):

   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## _Future Enhancements_

- _AI and IoT integration_ for more detailed supply chain analytics.
- Expanding QCheck to other high-risk products such as food and electronics.
- Improved scalability and gas optimizations for smart contract interactions.

---
