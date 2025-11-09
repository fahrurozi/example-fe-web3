import { Button } from "@heroui/button"
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi"
import { vaultABI } from "@/lib/abis/vault"
import { USDC_ADDRESS, VAULT_ADDRESS } from "@/lib/constants"
import { useAccount } from "wagmi"
import { erc20ABI } from "@/lib/abis/erc20"
import { useState } from "react"
import { writeContract } from "@wagmi/core"
import { config } from "@/lib/wagmi"
import Loading from "@/components/loading"

export default function Step5() {
  const [txHashApprove, setTxHashApprove] = useState<String | null>(null)
  const { writeContract: write, isPending, isSuccess, data, isError, status} = useWriteContract()
  const { address } = useAccount()
  const result = useWaitForTransactionReceipt({
    hash: txHashApprove as `0x${string}`,
  })
  const [loadingApprove, setLoadingApprove] = useState(false)

  const handleDeposit = () => {
    write({
      abi: vaultABI,
      address: VAULT_ADDRESS,
      functionName: "deposit",
      args: [
        1e6,
        address
      ],
    })
  }

  const handleApprove = () => {
    write({
      abi: erc20ABI,
      address: USDC_ADDRESS,
      functionName: "approve",
      args: [
        VAULT_ADDRESS,
        10e6
      ]
    })
  }

  const handleMint = () => {
    write({
      abi: erc20ABI,
      address: USDC_ADDRESS,
      functionName: "mint",
      args: [
        address,
        1e6
      ]
    })
  }

  const handleWithdraw = () => {
    write({
      abi: vaultABI,
      address: VAULT_ADDRESS,
      functionName: "withdraw",
      args: [
        1e6,
        address,
        address
      ]
    })
  }

  const handleApproveAndDeposit = async () => {
    // const deposit = writeContract(config, {
    //   abi: erc20ABI,
    //   address: USDC_ADDRESS,
    //   functionName: "approve",
    //   args: [
    //     VAULT_ADDRESS,
    //     10e6
    //   ]
    // })

    try{
      setLoadingApprove(true)
      const approve = await writeContract(config, {
        abi: vaultABI,
        address: VAULT_ADDRESS,
        functionName: "approve",
        args: [
          VAULT_ADDRESS,
          1e6
        ],
      })
  
      setTxHashApprove(approve)
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingApprove(false)
    }

    if (result.isSuccess) {
      handleDeposit()
    }
  }

  
  if(isPending || loadingApprove) return <Loading />


  return (
    <div className="flex flex-col gap-4 max-w-80">
      <p>Status: {status}</p>
      {isSuccess && <div>
        <p>Success</p>
        <p>Transaction hash: {data}</p>
      </div>}
      {isError && <div>
        <p>Error</p>
        <p>Transaction hash: {data}</p>
      </div>}
      <Button onClick={handleDeposit}>
        Deposit
      </Button>

      <Button onClick={handleApprove}>Approve</Button>

      <Button onClick={handleMint}>Mint</Button>

      <Button onClick={handleWithdraw}>Withdraw</Button>

      <Button onClick={handleApproveAndDeposit}>Approve and Deposit</Button>
    </div>
  );
}
