'use client';
import React, { useContext, useEffect } from 'react';
import Button from './Button';
import Logo from './Logo';
import ConnectionStatus from './ConnectionStatus';
import { useWalletContext } from '@/context/WalletProvider'
import { getWalletClient } from '@/lib/viem';

const Header = () => {
    const { walletAddress, isConnected, setWalletAddress, setIsConnected } = useWalletContext();

    const handleClick = async () => {
        const walletClient = getWalletClient();
        const [address] = await walletClient.requestAddresses();
        setWalletAddress(address);
        setIsConnected(true);
    }

    useEffect(() => {
        console.log({walletAddress, isConnected});
    }, [walletAddress, isConnected]);

    console.log({ walletAddress, isConnected });
    return (
        <header className='bg-card border-b border-border w-full flex-1'>
            <div className='flex justify-end h-[60px] items-center pr-5'>
                <div className="flex gap-[50px] items-center">
                    {isConnected && walletAddress && <ConnectionStatus walletAddress={walletAddress} />}
                    <Button
                        text={isConnected ? "Wallet Connected" : "Connect Wallet"}
                        onClick={handleClick}
                    />
                </div>
            </div>
        </header>
    )
}

export default Header;