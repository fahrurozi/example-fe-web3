import React from 'react'
import { useAccount, useBalance } from 'wagmi'
import { USDC_ADDRESS } from '@/lib/constants'

export default function Step2() {
  const { address } = useAccount()
  const {data} = useBalance(
    {
      address: address,
      token: USDC_ADDRESS ,
      query: {
        refetchInterval: 2000
      }
    }
  )

  return (
    <div>
      <p>{data?.symbol}: {data?.formatted}</p>
    </div>
  )
}
