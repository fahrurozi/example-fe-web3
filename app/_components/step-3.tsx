import { erc20ABI } from "@/lib/abis/erc20"
import { USDC_ADDRESS, VAULT_ADDRESS } from "@/lib/constants"
import { useReadContract } from "wagmi"
import { formatUnits } from "viem"
import { useAccount } from "wagmi"
import { vaultABI } from "@/lib/abis/vault"

export default function Step3() {
  const {address} = useAccount()

  const result = useReadContract({
    abi: vaultABI,
    address: VAULT_ADDRESS,
    functionName: "balanceOf",
    args: [address],
    query: {
      refetchInterval: 2000
    }
  })

  const resultAllowance = useReadContract({
    abi: erc20ABI,
    address: USDC_ADDRESS,
    functionName: "allowance",
    args: [address, VAULT_ADDRESS],
    query: {
      refetchInterval: 2000
    }
  })

  return (
    <div className='flex flex-col gap-2'>
      <p>Balance Supply: {formatUnits(result.data?? 0, 6)}</p>
      <p>Allowance: {formatUnits(resultAllowance.data?? 0, 6)}</p>
    </div>
  )
}
