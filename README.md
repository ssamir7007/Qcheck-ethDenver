<div align="center">

# 🔐 QCheck
### Decentralized medicine verification on Ethereum

**Verify authenticity. Trace provenance. Build trust.**

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white) ![Solidity](https://img.shields.io/badge/Solidity-363636?logo=solidity&logoColor=white) ![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?logo=ethereum&logoColor=white) ![Ethers.js](https://img.shields.io/badge/Ethers.js-2535A0?logo=ethereum&logoColor=white)

*Built for ETHDenver.*

</div>

## Overview

Counterfeit medicines can be difficult to identify once they move through a supply chain. **QCheck** explores a blockchain-backed verification approach: register medicine batches on Ethereum, associate products with QR codes, and allow consumers to check records without connecting a crypto wallet.

## Features

- **On-chain batch registration:** Smart contracts record medicine batch information.
- **QR-based verification:** Scan a product's code to look up its authenticity record.
- **Supply-chain traceability:** Track updates as products move between participants.
- **Wallet-free consumer flow:** Consumers can check a product without MetaMask.
- **Demo mode:** The application README previously documented a demo flow for exploration.

## Tech stack

| Layer | Technology |
| --- | --- |
| Interface | Next.js, React, Tailwind CSS |
| Blockchain | Ethereum, Solidity, Ethers.js |
| Data and services | MongoDB / Mongoose, Node.js |
| Product identification | QR codes |

## Run locally

**Requirements:** Node.js, npm, and any services or environment variables required by the feature you want to use.

```bash
git clone https://github.com/ssamir7007/Qcheck-ethDenver.git
cd Qcheck-ethDenver
npm install
cp .env_sample .env.local
npm run dev
```

Open **http://localhost:3000**. Review `.env_sample` and supply your own development credentials. Blockchain functionality may require a deployed contract and configured network; running the web app alone does not deploy a contract.

## How it works

1. A manufacturer registers a medicine batch.
2. A QR code identifies the product or batch.
3. Supply-chain events can be associated with its blockchain record.
4. A consumer scans the code to inspect verification information.

## Future directions

- Additional safeguards around product identifiers and physical-label tampering
- More supply-chain analytics and alerts
- Expanded product categories and contract testing

> **Project note:** QCheck is a prototype, not a substitute for medical or regulatory verification. Blockchain records cannot independently prove the physical contents of a package.

---

Made by [Shadman Samir](https://github.com/ssamir7007) · [More projects](https://github.com/ssamir7007?tab=repositories)
