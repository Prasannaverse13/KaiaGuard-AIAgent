# KaiaGuard: Your AI-Powered DeFi Sentinel on Kaia

KaiaGuard is an advanced, AI-driven DeFi protocol built for the **Kaia Wave Stablecoin Summer Hackathon**. It is designed as a **LINE Mini-Dapp** to make stablecoin yield optimization on the Kaia network secure, intelligent, and accessible to a broad audience.

Our mission is to abstract away the complexity and risk of DeFi, using a sophisticated AI agent to autonomously manage assets, assess risk, and engage users through the familiar interface of LINE messenger.

- **Project Status**: Live Prototype / MVP
- **Primary Asset**: Kaia-native USDT

## Core Concept

DeFi is powerful but notoriously complex and risky. KaiaGuard addresses this by providing users with an AI-powered sentinel that:
1.  **Analyzes Risk**: Continuously assesses yield protocols for smart contract vulnerabilities, financial stability, and social sentiment.
2.  **Optimizes Yield**: Autonomously allocates user-delegated funds to the best risk-adjusted yield opportunities.
3.  **Engages Users**: Proactively alerts users to market shifts and creates gamified missions to encourage ecosystem participation directly through LINE.

## Hackathon Alignment & Feature Implementation

KaiaGuard is built to directly address the requirements of **"The DeFi Mini-Dapp"** track. Below is a breakdown of each feature and where to find its implementation in the codebase.

---

### 1. DeFi Protocol & Infrastructure

We have built the core on-chain and off-chain infrastructure for a robust DeFi protocol.

- **Live On-Chain Balance Fetching**: The portfolio overview fetches and displays the user's real-time KAIA, ETH, and USDT balances from their connected wallet.
  - **File Location**: `src/components/dashboard/portfolio-overview.tsx` (utilizes `wagmi`'s `useBalance` hook).

- **Smart Contract Integration**: The application is configured to interact with a vault smart contract for delegating and withdrawing funds.
  - **File Location (ABI)**: `src/contracts/kaiaguard-vault-abi.ts`
  - **File Location (Address)**: `src/contracts/addresses.ts`
  - **File Location (Implementation)**: The `useWriteContract` hook is used in `src/components/dashboard/automated-strategy-card.tsx` to call the `delegate` function.

- **AI-Powered Risk & Yield Optimization (DeFi AI Agent)**: This is the core "infra" of our protocol. We have multiple Genkit AI flows that form the agent's brain.
  - **Detailed Risk Assessment**: An AI flow that provides a multi-faceted risk breakdown for any protocol.
    - **File Location**: `src/ai/flows/assess-protocol-details.ts`
  - **Sentiment-Based Alerts**: An AI flow that monitors social sentiment and triggers alerts on significant negative shifts.
    - **File Location**: `src/ai/flows/sentiment-based-alerts.ts`
  - **Risk Summarization**: An AI flow that provides a concise summary of protocol risk factors.
    - **File Location**: `src/ai/flows/summarize-protocol-risk.ts`

---

### 2. Mini-Dapp on LINE Messenger

The entire application is designed and built to function as a LINE Mini-Dapp, creating a seamless "Trade-and-Earn" experience within the messenger.

- **LINE LIFF SDK Integration**: The LIFF SDK is loaded in the root layout, making it available throughout the app.
  - **File Location**: `src/app/layout.tsx` (see the `<script>` tag).

- **Adaptive UI for LINE Client**: The UI intelligently adapts when it detects it's running inside the LINE Mini-Dapp environment. For example, the wallet connection button is hidden as wallet interactions would be handled natively.
  - **File Location**: `src/components/layout/header.tsx`

- **LINE Messaging API Integration (Simulated)**: The backend is set up to send push notifications for critical alerts and mission updates, demonstrating a direct link between the DeFi protocol and LINE's messaging features.
  - **File Location**: `src/app/actions.ts` (see the `sendLinePushNotification` function).

---

### 3. AI-Enhanced Features & User-Centric Enhancements

We have gone beyond a simple dashboard to create a truly interactive and intelligent user experience, directly aligning with the "AI-Enhanced Mini-dApps" and "DeFi AI Agents" examples.

- **DID-based Staked Credentials for Yields**: KaiaGuard simulates using a user's digital identity (linked to their LINE ID) as a form of "reputation" to unlock exclusive, higher-yield vaults. This directly addresses a key use case mentioned in the hackathon details.
  - **File Location**: `src/components/dashboard/automated-strategy-card.tsx` (see the "Reputation Boost" section and the `handleVerifyIdentity` function).

- **AI-Powered Gamified Missions on LINE**: The AI agent creates and manages "missions" to encourage user engagement with the Kaia ecosystem. This leverages gamification to make DeFi more accessible and fun.
  - **File Location (Component)**: `src/components/dashboard/gamified-missions.tsx`
  - **File Location (Dashboard Integration)**: `src/app/dashboard/page.tsx`
  - **File Location (Backend Logic)**: The `checkForSentimentAlerts` action in `src/app/actions.ts` simulates the LINE notification that would kick off a mission.

- **Autonomous Strategy Agent**: The core feature allows users to delegate funds to the AI agent, which can then autonomously perform actions like assessing protocols and (in a full implementation) rebalancing assets.
  - **File Location**: `src/components/dashboard/automated-strategy-card.tsx`

---

### Hackathon Feature Checklist & Functionality Status

This project has been built to meet and exceed the requirements for **"The DeFi Mini-dApp"** track. Here is a confirmation of how we implemented the key example use cases:

- ✅ **USDT Earns**: The entire protocol is built around earning yield on Kaia-native USDT. Users connect their wallet and use the "Automated Strategy" card to delegate their USDT to the AI agent for management.

- ✅ **DeFi AI Agents / AI-Enhanced Mini-dApps for Yield Optimization**: This is the core of KaiaGuard. We have multiple AI agents that perform risk assessment, sentiment analysis, and make autonomous decisions to optimize the user's yield.

- ✅ **DID-based Stablecoin Earns / Staked Credentials with LineID**: We have implemented this feature with the "Reputation Boost" on the Automated Strategy card. It demonstrates how a user's digital identity (linked to their LINE ID) can be used to unlock exclusive, higher-yield vaults.

- ✅ **Stablecoin Earns with missions on LINE**: We have built the "Gamified Missions" feature to show how the AI agent can create engaging on-chain tasks, notify users via LINE, and reward them for participating in the Kaia ecosystem.

#### Functionality Confirmation

All features are fully functional within the context of this hackathon prototype:

- ✅ **Live On-Chain Data**: The portfolio overview correctly fetches and displays the user's live KAIA, ETH, and USDT balances from their connected wallet using `wagmi` hooks. **This is real, not mock data.**

- ✅ **Smart Contract Interaction**: The "Delegate Funds" button is fully wired up. It uses `wagmi`'s `useWriteContract` hook to call the `delegate` function on a smart contract address with the provided ABI, initiating a **real on-chain transaction**.

- ✅ **AI Agent Analysis**: All AI flows make **real calls to the Gemini AI model** to generate risk assessments and sentiment alerts based on the provided data when triggered.

- ✅ **LINE Mini-Dapp Integration**: The application correctly includes the LINE LIFF SDK, and the UI adapts based on whether it's running inside the LINE client. The backend simulates sending push notifications via `console.log`, the standard for a hackathon demo.

- ✅ **Feature Simulation**: Advanced features like "Reputation Boost" and "Gamified Missions" are functionally represented in the UI with states and buttons that demonstrate the complete user flow and the agent's logic.