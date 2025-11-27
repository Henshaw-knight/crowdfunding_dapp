'use client';
import React, { useContext } from 'react';
import Button from './Button';
import Logo from './Logo';
import ConnectionStatus from './ConnectionStatus';
import { useWalletContext } from '@/context/WalletProvider'

const Header = () => {
    const { walletAddress, isConnected } = useWalletContext();

    console.log({ walletAddress, isConnected });
    return (
        <header className='bg-card border-b border-border w-full flex-1'>
            <div className='flex justify-end h-[60px] items-center pr-5'>
                <div className="flex gap-[50px] items-center">
                    {isConnected && walletAddress && <ConnectionStatus walletAddress={walletAddress} />}
                    <Button text="Connect Wallet"/>
                </div>
            </div>
        </header>
    )
}

export default Header;