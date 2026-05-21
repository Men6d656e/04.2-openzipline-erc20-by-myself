.PHONY: all clean build test deploy-anvil deploy-sepolia

# CRITICAL: Tell the Makefile to load variables from your .env file
-include .env

# Default target
all: clean build test

# Clean artifacts and cache
clean:
	forge clean

# Compile smart contracts
build:
	forge build

# Run tests
test:
	forge test -vvvv

# Deploy to local Anvil instance
deploy-anvil:
	PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 forge script script/DeployOZToken.s.sol:DeployOZToken --rpc-url http://127.0.0.1:8545 --broadcast -vvvv

# Deploy to Sepolia testnet using safely loaded .env variables
deploy-sepolia:
	forge script script/DeployOZToken.s.sol:DeployOZToken --rpc-url $(SEPOLIA_RPC_URL) --broadcast --verify --etherscan-api-key $(ETHERSCAN_API_KEY) -vvvv --force