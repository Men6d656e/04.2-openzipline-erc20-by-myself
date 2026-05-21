const CONFIG = {
    // You should update this address after deploying the contract
    CONTRACT_ADDRESS: "0x6BA5204B855A0ae42dDe2AD2a566d6123873d1bE",
    ABI: [
        "function name() view returns (string)",
        "function symbol() view returns (string)",
        "function totalSupply() view returns (uint256)",
        "function balanceOf(address) view returns (uint256)",
        "function allowance(address,address) view returns (uint256)",
        "function transfer(address,uint256) returns (bool)",
        "function approve(address,uint256) returns (bool)",
        "function transferFrom(address,address,uint256) returns (bool)",
        "function owner() view returns (address)",
        "function mint(address,uint256)"
    ]
};
