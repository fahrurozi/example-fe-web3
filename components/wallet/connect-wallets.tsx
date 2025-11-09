import { Button } from "@heroui/button"
import { useAccount, useConnect, useDisconnect } from "wagmi"


export function ConnectWallet() {
    const { connectors, connect } = useConnect()
    const { address, isConnected } = useAccount()
    const {disconnect} = useDisconnect()

    return (
        <div>
            {!isConnected ?(
                connectors.map((connector) => (
                    <Button key={connector.id} onClick={() => connect({ connector })}>
                        {connector.name}
                    </Button>
                ))
            ) : (
                <div><p>{address}</p><Button onPress={() => disconnect()}>Disconnect</Button></div>
            )
                
            }
        </div>
    )
}