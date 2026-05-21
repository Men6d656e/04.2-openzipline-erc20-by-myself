# OpenZeppelinToken (OZT) | Full-Stack Decentralized Application

A strictly modular, highly secure Web3 decentralized application (dApp) demonstrating a standard ERC-20 token ecosystem. Built using the robust **Foundry** smart contract development framework and **OpenZeppelin** libraries. It features a completely vanilla JavaScript frontend interacting natively with standard Ethereum providers (like MetaMask) via `ethers.js`.

---

## 📑 Table of Contents
1. [Core Features](#core-features)
2. [Architecture & Tech Stack](#architecture--tech-stack)
3. [Developer Guide](#developer-guide)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Smart Contract Compilation & Testing](#smart-contract-compilation--testing)
    - [Deployment Workflow](#deployment-workflow)
4. [Frontend Configuration & Usage](#frontend-configuration--usage)
5. [Project Structure](#project-structure)

---

## 🌟 Core Features
- **OpenZeppelin Standardized:** Built strictly upon `@openzeppelin/contracts` ensuring maximum security by utilizing audited, standard `ERC20` and `Ownable` contracts.
- **Dynamic Access Control:** Provides a custom `mint(address to, uint256 amount)` method protected by the `onlyOwner` modifier, enabling the administrator to inject supply in the future.
- **Automated Workflows:** A fully scripted `Makefile` provides standardized CI/CD-style command structures reducing friction during compilation, testing, and deployment.
- **Role-Aware UI:** The vanilla JavaScript frontend dynamically reads the connected wallet state. If the connected user is the contract owner, it conditionally reveals hidden administrative capabilities (Minting).
- **Responsive Dark Theme:** The dashboard ships with a modern, elegant, and fully responsive CSS structure ensuring excellent UX.

---

## 🏗 Architecture & Tech Stack

### Smart Contract Layer
- **Language:** Solidity `^0.8.20`
- **Framework:** [Foundry](https://getfoundry.sh/) (Forge, Anvil, Cast)
- **Library:** OpenZeppelin Contracts (ERC20, Ownable)

### Frontend Layer
- **Core:** HTML5, CSS3, Vanilla JavaScript (ES6)
- **Web3 Integration:** `ethers.js` (v6 UMD script)
- **Web3 Provider:** Native `window.ethereum` (MetaMask) injection

---

## 💻 Developer Guide

### Prerequisites
Ensure you have the following installed on your machine:
- [Git](https://git-scm.com/)
- [Foundry](https://getfoundry.sh/) (provides `forge`, `anvil`, `cast`)
- A modern Web Browser with the [MetaMask](https://metamask.io/) extension.

### Installation
1. Clone the repository and navigate into the workspace.
2. Ensure OpenZeppelin dependency is accessible via Foundry.
```bash
forge install OpenZeppelin/openzeppelin-contracts --no-commit
```

### Smart Contract Compilation & Testing
This project ships with a pre-configured `Makefile`. You can cleanly compile and aggressively test your contracts directly:

To compile the contracts:
```bash
make build
```

To run the robust test suite (which covers initialization, transfers, approvals, and security access restrictions):
```bash
make test
```
*(The `-vvvv` flag is enabled by default to print highly verbose execution traces for developer transparency).*

---

### Deployment Workflow

**1. Local Deployment (Anvil)**
Open a separate terminal window and start your local EVM environment:
```bash
anvil
```
Back in your primary terminal, use the `Makefile` command which executes the broadcast using the standard Anvil local private key.
```bash
make deploy-anvil
```

**2. Testnet Deployment (Sepolia)**
To push to the live public testnet (Sepolia), create a `.env` file in the root directory:
```env
SEPOLIA_RPC_URL="https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_KEY"
PRIVATE_KEY="YOUR_WALLET_PRIVATE_KEY"
ETHERSCAN_API_KEY="YOUR_ETHER_SCAN_API_KEY"

```
Once configured, initiate the deployment (Note: This includes automatic Etherscan verification):
```bash
make deploy-sepolia
```

---

## 🖥 Frontend Configuration & Usage

Once your contract successfully deploys, you will receive a newly deployed contract address in your terminal. You must configure the frontend to interact with it.

1. Navigate to `frontend/js/config.js`.
2. Update the `CONTRACT_ADDRESS` constant to your newly deployed OZT token address:
```javascript
const CONFIG = {
    CONTRACT_ADDRESS: "0xYourDeployedAddressHere...",
    // ... ABI configuration 
};
```
3. Boot up a local HTTP server to host the web application. If you have Python installed, you can simply run:
```bash
cd frontend
python3 -m http.server 8000
```
4. Open your browser and navigate to `http://localhost:8000`.
   - Ensure MetaMask is configured to the network where your contract is deployed (e.g., Localhost 8545 for Anvil, or Sepolia).
   - Click **Connect Wallet** and interact with the standard token functionalities (Transfer, Approve, TransferFrom).

---

## 📁 Project Structure

```text
├── Makefile                   # High-level automation targets for development workflow
├── foundry.toml               # Foundry compiler configurations & OZ remappings
├── src/
│   └── OZToken.sol            # The Core ERC-20 Smart Contract implementation
├── script/
│   └── DeployOZToken.s.sol    # Deployment scripting enabling vm broadcasts
├── test/
│   └── OZToken.t.sol          # Hardened local environment testing mechanisms
└── frontend/
    ├── index.html             # Entry-point marketing & project information
    ├── app.html               # The interactive dApp Dashboard workspace
    ├── css/
    │   └── style.css          # Unified dynamic & responsive styling layer
    └── js/
        ├── config.js          # Exported ABI mappings and environment configs
        └── app.js             # Native Vanilla JS Web3 application logic & DOM manipulation
```
