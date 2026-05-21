// Global state
let provider;
let signer;
let contract;
let userAddress = null;
let ownerAddress = null;
let decimals = 18; // Default ERC20 decimals

// DOM Elements
const connectBtn = document.getElementById('connectBtn');
const walletAddressDisplay = document.getElementById('walletAddress');
const statusMessage = document.getElementById('statusMessage');

// Token Info Elements
const tokenNameEl = document.getElementById('tokenName');
const tokenSymbolEl = document.getElementById('tokenSymbol');
const totalSupplyEl = document.getElementById('totalSupply');
const ownerAddressEl = document.getElementById('ownerAddress');
const userBalanceEl = document.getElementById('userBalance');

// Sections
const mintSection = document.getElementById('mintSection');

/**
 * Initialize the application
 */
async function init() {
    if (typeof window.ethereum !== 'undefined') {
        console.log("Ethereum provider detected.");
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
            if (accounts.length > 0) {
                handleConnectedAccount(accounts[0]);
            } else {
                handleDisconnectedAccount();
            }
        });

        // Listen for chain changes
        window.ethereum.on('chainChanged', () => {
            window.location.reload();
        });

        // Setup Contract instance if connected
        try {
            provider = new ethers.BrowserProvider(window.ethereum);
            const accounts = await provider.listAccounts();
            if (accounts.length > 0) {
                await handleConnectedAccount(accounts[0].address);
            }
        } catch (error) {
            console.error("Initialization error:", error);
        }
    } else {
        showStatus("Please install MetaMask to use this dApp.", "error");
    }

    // Event Listeners
    connectBtn.addEventListener('click', connectWallet);
    document.getElementById('transferBtn').addEventListener('click', handleTransfer);
    document.getElementById('approveBtn').addEventListener('click', handleApprove);
    document.getElementById('transferFromBtn').addEventListener('click', handleTransferFrom);
    document.getElementById('mintBtn').addEventListener('click', handleMint);
}

/**
 * Connect Wallet
 */
async function connectWallet() {
    if (!window.ethereum) {
        showStatus("MetaMask is not installed!", "error");
        return;
    }

    try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        await handleConnectedAccount(accounts[0]);
        showStatus("Wallet connected successfully!", "success");
    } catch (error) {
        showStatus(`Connection failed: ${error.message}`, "error");
    }
}

/**
 * Handle successful connection
 */
async function handleConnectedAccount(address) {
    userAddress = address;
    walletAddressDisplay.textContent = `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    connectBtn.textContent = "Connected";
    connectBtn.disabled = true;

    // Initialize ethers provider and contract
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(CONFIG.CONTRACT_ADDRESS, CONFIG.ABI, signer);

    await fetchTokenData();
}

/**
 * Handle disconnection
 */
function handleDisconnectedAccount() {
    userAddress = null;
    walletAddressDisplay.textContent = "Not Connected";
    connectBtn.textContent = "Connect Wallet";
    connectBtn.disabled = false;
    mintSection.style.display = "none";
    
    // Clear displays
    tokenNameEl.textContent = "...";
    tokenSymbolEl.textContent = "...";
    totalSupplyEl.textContent = "...";
    ownerAddressEl.textContent = "...";
    userBalanceEl.textContent = "...";
}

/**
 * Fetch and display token data
 */
async function fetchTokenData() {
    try {
        if (!contract) return;

        const [name, symbol, totalSupply, owner, balance] = await Promise.all([
            contract.name(),
            contract.symbol(),
            contract.totalSupply(),
            contract.owner(),
            contract.balanceOf(userAddress)
        ]);

        ownerAddress = owner;

        tokenNameEl.textContent = name;
        tokenSymbolEl.textContent = symbol;
        
        // Format with 18 decimals
        const formattedSupply = ethers.formatUnits(totalSupply, decimals);
        totalSupplyEl.textContent = `${parseFloat(formattedSupply).toLocaleString()}`;
        
        ownerAddressEl.textContent = owner;
        
        const formattedBalance = ethers.formatUnits(balance, decimals);
        userBalanceEl.textContent = `${parseFloat(formattedBalance).toLocaleString()}`;

        // Show/hide mint section based on owner
        if (userAddress.toLowerCase() === ownerAddress.toLowerCase()) {
            mintSection.style.display = "block";
        } else {
            mintSection.style.display = "none";
        }

    } catch (error) {
        console.error("Error fetching token data:", error);
        showStatus("Failed to load token data. Is the contract address correct?", "error");
    }
}

/**
 * Handle Transfer
 */
async function handleTransfer() {
    const to = document.getElementById('transferTo').value;
    const amount = document.getElementById('transferAmount').value;

    if (!to || !amount) {
        showStatus("Please provide recipient and amount.", "error");
        return;
    }

    try {
        showStatus("Initiating transfer...", "info");
        const parsedAmount = ethers.parseUnits(amount.toString(), decimals);
        const tx = await contract.transfer(to, parsedAmount);
        
        showStatus("Waiting for confirmation...", "info");
        await tx.wait();
        
        showStatus("Transfer successful!", "success");
        await fetchTokenData(); // Refresh balances
    } catch (error) {
        console.error(error);
        showStatus(`Transfer failed: ${error.reason || error.message}`, "error");
    }
}

/**
 * Handle Approve
 */
async function handleApprove() {
    const spender = document.getElementById('approveSpender').value;
    const amount = document.getElementById('approveAmount').value;

    if (!spender || !amount) {
        showStatus("Please provide spender and amount.", "error");
        return;
    }

    try {
        showStatus("Initiating approval...", "info");
        const parsedAmount = ethers.parseUnits(amount.toString(), decimals);
        const tx = await contract.approve(spender, parsedAmount);
        
        showStatus("Waiting for confirmation...", "info");
        await tx.wait();
        
        showStatus("Approval successful!", "success");
    } catch (error) {
        console.error(error);
        showStatus(`Approval failed: ${error.reason || error.message}`, "error");
    }
}

/**
 * Handle TransferFrom
 */
async function handleTransferFrom() {
    const from = document.getElementById('transferFromSender').value;
    const to = document.getElementById('transferFromTo').value;
    const amount = document.getElementById('transferFromAmount').value;

    if (!from || !to || !amount) {
        showStatus("Please fill all fields.", "error");
        return;
    }

    try {
        showStatus("Initiating delegated transfer...", "info");
        const parsedAmount = ethers.parseUnits(amount.toString(), decimals);
        const tx = await contract.transferFrom(from, to, parsedAmount);
        
        showStatus("Waiting for confirmation...", "info");
        await tx.wait();
        
        showStatus("Delegated transfer successful!", "success");
        await fetchTokenData();
    } catch (error) {
        console.error(error);
        showStatus(`TransferFrom failed: ${error.reason || error.message}`, "error");
    }
}

/**
 * Handle Mint (Owner Only)
 */
async function handleMint() {
    const to = document.getElementById('mintTo').value;
    const amount = document.getElementById('mintAmount').value;

    if (!to || !amount) {
        showStatus("Please provide address and amount.", "error");
        return;
    }

    try {
        showStatus("Initiating mint...", "info");
        const parsedAmount = ethers.parseUnits(amount.toString(), decimals);
        const tx = await contract.mint(to, parsedAmount);
        
        showStatus("Waiting for confirmation...", "info");
        await tx.wait();
        
        showStatus("Minting successful!", "success");
        await fetchTokenData();
    } catch (error) {
        console.error(error);
        showStatus(`Minting failed: ${error.reason || error.message}`, "error");
    }
}

/**
 * Utility to display status messages
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    
    // Auto-hide after 5 seconds if it's a success or info message
    if (type !== 'error') {
        setTimeout(() => {
            statusMessage.classList.add('hidden');
        }, 5000);
    }
}

// Start app
window.addEventListener('DOMContentLoaded', init);
