.PHONY: all clean build test deploy-anvil deploy-sepolia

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

# Deploy to local Anvil instance (make sure anvil is running on port 8545)
# Using standard Anvil local private key
deploy-anvil:
	PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 forge script script/DeployOZToken.s.sol:DeployOZToken --rpc-url http://127.0.0.1:8545 --broadcast -vvvv

# Deploy to Sepolia testnet using .env variables
deploy-sepolia:
	forge script script/DeployOZToken.s.sol:DeployOZToken --rpc-url $${SEPOLIA_RPC_URL} --broadcast --verify -vvvv
