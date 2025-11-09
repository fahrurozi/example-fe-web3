import React from 'react'
import { useSwitchChain, useAccount } from 'wagmi'
import { Button } from "@heroui/button"

export function ChainSelector() {
    const { chainId } = useAccount()
    const { chains, switchChain} = useSwitchChain()
    

    return (
        <div>
            {
                chains.map((chain) => (
                    <Button color={chainId === chain.id? `primary`: `secondary`} key={chain.id} onClick={() => switchChain({ chainId: chain.id })}>
                        {chain.name} {chain.id}
                    </Button>
                ))
            }
            
        </div>
    )
}
