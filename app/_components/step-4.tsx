import { useAccount, useSimulateContract } from "wagmi"
import { vaultABI } from "@/lib/abis/vault"
import { VAULT_ADDRESS } from "@/lib/constants"
import { erc20ABI } from "@/lib/abis/erc20"
import { USDC_ADDRESS } from "@/lib/constants"

export default function Step4() {

  const { address } = useAccount()

  // const result = useSimulateContract({
  //   abi: vaultABI,
  //   address: VAULT_ADDRESS,
  //   functionName: "deposit",
  //   args: [
  //     1e6,
  //     address
  //   ],
  //   query: {
  //     refetchInterval: 5000
  //   }
  // })

  const result = useSimulateContract({
    abi: erc20ABI,
    address: USDC_ADDRESS,
    functionName: "mint",
    args: [
      address,
      1e6
    ],
    query: {
      refetchInterval: 5000
    }
  })


  return (
    <div className="flex flex-col gap-4">
      {result.isLoading && <p>Loading...</p>}
      {result.error?.message && <p>{result.error?.message}</p>}
      {result.isSuccess && <p>Success</p>}

    </div>
  );
}
