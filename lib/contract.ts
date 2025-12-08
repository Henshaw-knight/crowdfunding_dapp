import { contractABI } from "./contractABI"
import { CONTRACT_ADDRESS } from "./contractAdddress"
import { publicClient } from "./viem"
import { Address, formatEther, parseEther } from 'viem'
import { getWalletClient } from '@/lib/viem';
import { sepolia } from "viem/chains";

export const getETHPrice = async() => {
    const res = await publicClient.readContract({
        address: CONTRACT_ADDRESS,
        abi: contractABI,
        functionName: 'getPrice',
    });

    // const ethPrice = (Number(res))/1e18;
    const ethPrice = formatEther(res as bigint);
    return ethPrice;
}


export const getNumberOfFunders = async() => {
    const res = await publicClient.readContract({
        address: CONTRACT_ADDRESS,
        abi: contractABI,
        functionName: 'getFundersCount',
    })
    return Number(res);
}

export const fundContract = async( ethAmount: string, walletAddress: Address) => {
    const walletClient = await getWalletClient();

    const txHash = await walletClient.writeContract({
        address: CONTRACT_ADDRESS,
        abi: contractABI,
        functionName: 'fund',
        // value: BigInt(ethAmount * 1e18), or
        value: parseEther(ethAmount),
        account: walletAddress,
        chain: sepolia
    })

    return txHash;
}