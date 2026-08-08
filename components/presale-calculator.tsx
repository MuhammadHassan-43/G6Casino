// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import {
//   TrendingUp,
//   TrendingDown,
//   RefreshCw,
//   AlertCircle,
//   X,
//   CheckCircle,
//   AlertTriangle,
//   Wallet,
//   Clock,
// } from "lucide-react"
// import { useAccount, useWriteContract, useConnect, useReadContract, useReadContracts } from "wagmi"
// import { parseEther, formatEther, formatUnits } from "viem"
// import { PRESALE_ADDRESS, PRESALE_ABI } from "@/abi/presale_abi"

// interface Toast {
//   id: string
//   type: "success" | "error" | "warning"
//   message: string
// }

// export function PresaleCalculator() {
//   const [ethAmount, setEthAmount] = useState("")
//   const [g6cAmount, setG6cAmount] = useState("0")
//   const [ethPrice, setEthPrice] = useState(0)
//   const [priceChange24h, setPriceChange24h] = useState(0)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [lastUpdated, setLastUpdated] = useState("")
//   const [dataSource, setDataSource] = useState("")
//   const [toasts, setToasts] = useState<Toast[]>([])

//   const { address, isConnected } = useAccount()
//   const { writeContract, isPending } = useWriteContract()
//   const { connect, connectors } = useConnect()

//   // Contract reads
//   const {
//     data: contractData,
//     isLoading: contractLoading,
//     refetch: refetchContract,
//   } = useReadContracts({
//     contracts: [
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "tokenPriceInUSDT",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "totalETHRaised",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "totalSold",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "saleActive",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "claimEnabled",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "HARD_CAP",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "SOFT_CAP",
//       },
//       {
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "getTokenPriceInETH",
//       },
//     ],
//   })

//   // User's pending tokens (only if connected)
//   const { data: pendingTokens } = useReadContract({
//     address: PRESALE_ADDRESS,
//     abi: PRESALE_ABI,
//     functionName: "pendingTokens",
//     args: address ? [address] : undefined,
//     query: {
//       enabled: !!address,
//     },
//   })

//   // Extract contract data
//   const tokenPriceUSDT = contractData?.[0]?.result ? Number(formatUnits(contractData[0].result as bigint, 18)) : 0.009
//   const totalETHRaised = contractData?.[1]?.result ? Number(formatEther(contractData[1].result as bigint)) : 0
//   const totalSold = contractData?.[2]?.result ? Number(formatUnits(contractData[2].result as bigint, 18)) : 0
//   const saleActive = (contractData?.[3]?.result as boolean) ?? true
//   const claimEnabled = (contractData?.[4]?.result as boolean) ?? false
//   const hardCap = contractData?.[5]?.result ? Number(formatEther(contractData[5].result as bigint)) : 1000
//   const softCap = contractData?.[6]?.result ? Number(formatEther(contractData[6].result as bigint)) : 100
//   const tokenPriceETH = contractData?.[7]?.result ? Number(formatEther(contractData[7].result as bigint)) : 0
//   const userPendingTokens = pendingTokens ? Number(formatUnits(pendingTokens as bigint, 18)) : 0

//   // Calculate presale progress
//   const progressPercentage = (totalETHRaised / hardCap) * 100
//   const softCapReached = totalETHRaised >= softCap

//   const showToast = (type: "success" | "error" | "warning", message: string) => {
//     const id = Math.random().toString(36).substr(2, 9)
//     const newToast: Toast = { id, type, message }

//     setToasts((prev) => [...prev, newToast])

//     setTimeout(() => {
//       setToasts((prev) => prev.filter((toast) => toast.id !== id))
//     }, 3000)
//   }

//   const removeToast = (id: string) => {
//     setToasts((prev) => prev.filter((toast) => toast.id !== id))
//   }

//   const fetchEthPrice = async () => {
//     try {
//       setLoading(true)
//       setError("")
//       const response = await fetch("/api/crypto-price", {
//         method: "GET",
//         headers: { "Content-Type": "application/json" },
//         cache: "no-store",
//       })

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

//       const data = await response.json()
//       if (data.error) setError(data.error)

//       setEthPrice(data.ethPrice)
//       setPriceChange24h(data.priceChange24h || 0)
//       setLastUpdated(data.timestamp)
//       setDataSource(data.source)
//     } catch (err) {
//       console.error("Error fetching ETH price:", err)
//       setError("Failed to load ETH price")
//       setEthPrice(3500)
//       setPriceChange24h(0)
//       setDataSource("fallback")
//       setLastUpdated(new Date().toISOString())
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchEthPrice()
//     const interval = setInterval(fetchEthPrice, 60000)
//     return () => clearInterval(interval)
//   }, [])

//   useEffect(() => {
//     if (ethAmount && tokenPriceETH > 0) {
//       const ethValue = Number.parseFloat(ethAmount)
//       if (!isNaN(ethValue) && ethValue > 0) {
//         const g6cTokens = ethValue / tokenPriceETH
//         setG6cAmount(
//           g6cTokens.toLocaleString("en-US", {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }),
//         )
//       } else {
//         setG6cAmount("0")
//       }
//     } else {
//       setG6cAmount("0")
//     }
//   }, [ethAmount, tokenPriceETH])

//   const handleEthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value
//     if (value === "" || /^\d*\.?\d*$/.test(value)) {
//       setEthAmount(value)
//     }
//   }

//   const formatTime = (timestamp: string) => {
//     if (!timestamp) return ""
//     return new Date(timestamp).toLocaleTimeString()
//   }

//   const handleConnectWallet = async () => {
//     try {
//       const connector = connectors[0]
//       if (connector) {
//         connect({ connector })
//         showToast("success", "Wallet connection initiated!")
//       } else {
//         showToast("error", "No wallet connector available")
//       }
//     } catch (err) {
//       console.error("Connect wallet error:", err)
//       showToast("error", "Failed to connect wallet")
//     }
//   }

//   const handleBuyTokens = async () => {
//     try {
//       if (!isConnected) {
//         showToast("warning", "Please connect your wallet first")
//         return
//       }

//       if (!saleActive) {
//         showToast("warning", "Presale is not currently active")
//         return
//       }

//       if (!ethAmount || Number(ethAmount) <= 0) {
//         showToast("warning", "Please enter a valid ETH amount")
//         return
//       }

//       const ethValue = Number(ethAmount)
//       if (totalETHRaised + ethValue > hardCap) {
//         showToast("warning", "This purchase would exceed the hard cap")
//         return
//       }

//       writeContract({
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "buyTokens",
//         value: parseEther(ethAmount),
//       })

//       showToast("success", "Transaction initiated successfully!")
//     } catch (err) {
//       console.error("Buy token error:", err)
//       showToast("error", "Transaction failed. Please try again.")
//     }
//   }

//   const handleClaimTokens = async () => {
//     try {
//       if (!isConnected) {
//         showToast("warning", "Please connect your wallet first")
//         return
//       }

//       if (!claimEnabled) {
//         showToast("warning", "Token claiming is not yet enabled")
//         return
//       }

//       if (userPendingTokens <= 0) {
//         showToast("warning", "You have no tokens to claim")
//         return
//       }

//       writeContract({
//         address: PRESALE_ADDRESS,
//         abi: PRESALE_ABI,
//         functionName: "claimTokens",
//       })

//       showToast("success", "Claim transaction initiated!")
//     } catch (err) {
//       console.error("Claim tokens error:", err)
//       showToast("error", "Claim failed. Please try again.")
//     }
//   }

//   const getToastIcon = (type: string) => {
//     switch (type) {
//       case "success":
//         return <CheckCircle className="w-5 h-5 text-green-400" />
//       case "error":
//         return <AlertCircle className="w-5 h-5 text-red-400" />
//       case "warning":
//         return <AlertTriangle className="w-5 h-5 text-yellow-400" />
//       default:
//         return <AlertCircle className="w-5 h-5 text-blue-400" />
//     }
//   }

//   const getToastStyles = (type: string) => {
//     switch (type) {
//       case "success":
//         return "bg-green-900/90 border-green-500/50 text-green-100"
//       case "error":
//         return "bg-red-900/90 border-red-500/50 text-red-100"
//       case "warning":
//         return "bg-yellow-900/90 border-yellow-500/50 text-yellow-100"
//       default:
//         return "bg-blue-900/90 border-blue-500/50 text-blue-100"
//     }
//   }
  
//   return (
//     <div className="space-y-6 relative">
//       {/* Toast Notifications */}
//       <div className="fixed top-4 right-4 z-50 space-y-2">
//         {toasts.map((toast) => (
//           <div
//             key={toast.id}
//             className={`flex items-center gap-3 p-4 rounded-lg border backdrop-blur-sm shadow-lg transform transition-all duration-300 ease-in-out animate-in slide-in-from-right ${getToastStyles(toast.type)}`}
//             style={{ minWidth: "300px" }}
//           >
//             {getToastIcon(toast.type)}
//             <span className="flex-1 text-sm font-medium">{toast.message}</span>
//             <button onClick={() => removeToast(toast.id)} className="text-gray-400 hover:text-white transition-colors">
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Presale Status */}
//       <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-600/30">
//         <div className="flex items-center justify-between mb-3">
//           <h3 className="text-lg font-semibold text-white">Presale Status</h3>
//           <div className="flex items-center gap-2">
//             <div className={`w-2 h-2 rounded-full ${saleActive ? "bg-green-400" : "bg-red-400"}`} />
//             <span className={`text-sm ${saleActive ? "text-green-400" : "text-red-400"}`}>
//               {saleActive ? "Active" : "Inactive"}
//             </span>
//           </div>
//         </div>

//         {/* Progress Bar */}
//         <div className="mb-4">
//           <div className="flex justify-between text-sm text-gray-400 mb-2">
//             <span>Progress</span>
//             <span>{progressPercentage.toFixed(1)}%</span>
//           </div>
//           <div className="w-full bg-gray-700 rounded-full h-3">
//             <div
//               className={`h-3 rounded-full transition-all duration-500 ${
//                 softCapReached
//                   ? "bg-gradient-to-r from-green-500 to-blue-500"
//                   : "bg-gradient-to-r from-pink-500 to-orange-500"
//               }`}
//               style={{ width: `${Math.min(progressPercentage, 100)}%` }}
//             />
//           </div>
//           <div className="flex justify-between text-xs text-gray-500 mt-1">
//             <span>Soft Cap: {softCap} ETH</span>
//             <span>Hard Cap: {hardCap} ETH</span>
//           </div>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 gap-4">
//           <div className="text-center">
//             <div className="text-sm text-gray-400">ETH Raised</div>
//             <div className="text-lg font-bold text-blue-400">
//               {contractLoading ? "Loading..." : `${totalETHRaised.toFixed(2)} ETH`}
//             </div>
//           </div>
//           <div className="text-center">
//             <div className="text-sm text-gray-400">Tokens Sold</div>
//             <div className="text-lg font-bold text-purple-400">
//               {contractLoading ? "Loading..." : `${totalSold.toLocaleString()} G6C`}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ETH Price Display */}
//       <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-gray-600/30">
//         <div className="flex items-center justify-between mb-2">
//           <div className="text-sm text-gray-400">Current ETH Price</div>
//           <div className="flex items-center space-x-2">
//             {dataSource === "fallback" && <AlertCircle className="w-4 h-4 text-yellow-500" />}
//             <button
//               onClick={() => {
//                 fetchEthPrice()
//                 refetchContract()
//               }}
//               disabled={loading}
//               className="text-gray-400 hover:text-white transition-colors disabled:opacity-50"
//               title="Refresh price"
//             >
//               <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
//             </button>
//           </div>
//         </div>
//         {loading ? (
//           <div className="text-lg font-bold text-yellow-500">Loading...</div>
//         ) : (
//           <div>
//             <div className="text-lg font-bold text-green-400">
//               ${ethPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
//             </div>
//             {priceChange24h !== 0 && (
//               <div
//                 className={`flex items-center justify-center text-sm mt-1 ${
//                   priceChange24h >= 0 ? "text-green-400" : "text-red-400"
//                 }`}
//               >
//                 {priceChange24h >= 0 ? (
//                   <TrendingUp className="w-3 h-3 mr-1" />
//                 ) : (
//                   <TrendingDown className="w-3 h-3 mr-1" />
//                 )}
//                 {priceChange24h >= 0 ? "+" : ""}
//                 {priceChange24h.toFixed(2)}% (24h)
//               </div>
//             )}
//             <div className="text-xs text-gray-500 mt-1">
//               {dataSource === "fallback" ? (
//                 <span className="text-yellow-400">Using fallback price</span>
//               ) : (
//                 `Updated: ${formatTime(lastUpdated)}`
//               )}
//             </div>
//           </div>
//         )}
//         {error && (
//           <div className="text-xs text-red-400 mt-2 p-2 bg-red-900/20 rounded border border-red-500/30">{error}</div>
//         )}
//       </div>

//       {/* Token Price and Stage Row */}
//       <div className="grid grid-cols-2 gap-4">
//         <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
//           <div className="text-sm text-gray-400 mb-1">Token Price</div>
//           <div className="text-lg font-bold text-yellow-500">
//             {contractLoading ? "Loading..." : `$${tokenPriceUSDT.toFixed(4)}`}
//           </div>
//         </div>
//         <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
//           <div className="text-sm text-gray-400 mb-1">Claim Status</div>
//           <div className={`text-lg font-bold ${claimEnabled ? "text-green-400" : "text-orange-400"}`}>
//             {contractLoading ? "Loading..." : claimEnabled ? "Enabled" : "Disabled"}
//           </div>
//         </div>
//       </div>

//       {/* User's Pending Tokens (if connected) */}
//       {isConnected && (
//         <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
//           <div className="flex items-center gap-2 mb-2">
//             <Wallet className="w-4 h-4 text-blue-400" />
//             <span className="text-sm text-blue-300">Your Pending Tokens</span>
//           </div>
//           <div className="text-xl font-bold text-blue-400">{userPendingTokens.toLocaleString()} G6C</div>
//           {userPendingTokens > 0 && claimEnabled && (
//             <Button
//               onClick={handleClaimTokens}
//               className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
//               disabled={isPending}
//             >
//               {isPending ? "Claiming..." : "Claim Tokens"}
//             </Button>
//           )}
//           {userPendingTokens > 0 && !claimEnabled && (
//             <div className="flex items-center gap-2 mt-2 text-xs text-orange-400">
//               <Clock className="w-3 h-3" />
//               <span>Claiming will be enabled after presale ends</span>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Input Fields Row */}
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm text-gray-400 mb-2">You Pay (ETH)</label>
//           <input
//             type="text"
//             value={ethAmount}
//             onChange={handleEthChange}
//             placeholder="0.1"
//             className="w-full p-3 bg-gray-800/70 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none transition-colors"
//             disabled={!saleActive}
//           />
//           {ethAmount && ethPrice > 0 && (
//             <div className="text-xs text-gray-400 mt-1">
//               ≈ $
//               {(Number.parseFloat(ethAmount) * ethPrice).toLocaleString("en-US", {
//                 minimumFractionDigits: 2,
//                 maximumFractionDigits: 2,
//               })}{" "}
//               USD
//             </div>
//           )}
//         </div>
//         <div>
//           <label className="block text-sm text-gray-400 mb-2">You Get (G6C)</label>
//           <input
//             type="text"
//             value={g6cAmount}
//             readOnly
//             className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white cursor-not-allowed"
//           />
//           <div className="text-xs text-gray-400 mt-1">G6C Tokens</div>
//         </div>
//       </div>

//       {/* Connect Wallet / Buy Button */}
//       {!isConnected ? (
//         <Button
//           className="w-full py-4 rounded-lg font-semibold text-lg 
//                     bg-transparent hover:bg-transparent 
//                     border-transparent hover:border-transparent 
//                     shadow-none hover:shadow-none"
//         >
//           <w3m-button />
//         </Button>

//       ) : (
//         <Button
//           onClick={handleBuyTokens}
//           className={`w-full py-4 rounded-lg font-semibold text-lg disabled:opacity-50 ${
//             saleActive
//               ? "bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600"
//               : "bg-gray-600 cursor-not-allowed"
//           }`}
//           disabled={!ethAmount || Number.parseFloat(ethAmount) <= 0 || loading || isPending || !saleActive}
//         >
//           {isPending ? "Processing..." : saleActive ? "Buy G6C Now" : "Sale Inactive"}
//         </Button>
//       )}

//       {/* Debug Info (remove in production) */}
//       {/* {process.env.NODE_ENV === "development" && (
//         <div className="text-xs text-gray-500 p-2 bg-gray-900/50 rounded">
//           <div>Contract Loading: {contractLoading ? "Yes" : "No"}</div>
//           <div>Token Price USDT: ${tokenPriceUSDT}</div>
//           <div>Token Price ETH: {tokenPriceETH} ETH</div>
//           <div>Total ETH Raised: {totalETHRaised} ETH</div>
//           <div>Sale Active: {saleActive ? "Yes" : "No"}</div>
//           <div>Claim Enabled: {claimEnabled ? "Yes" : "No"}</div>
//           <div>Wallet Connected: {isConnected ? "Yes" : "No"}</div>
//           <div>Pending Tokens: {userPendingTokens}</div>
//         </div>
//       )} */}
//     </div>
//   )
// }

"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  AlertCircle,
  X,
  CheckCircle,
  AlertTriangle,
  Wallet,
  Clock,
} from "lucide-react"
import {
  useAccount,
  useWriteContract,
  useConnect,
  useReadContract,
  useReadContracts,
  useWaitForTransactionReceipt,
} from "wagmi"
import { parseEther, formatEther, formatUnits } from "viem"
import { PRESALE_ADDRESS, PRESALE_ABI } from "@/abi/presale_abi"

interface Toast {
  id: string
  type: "success" | "error" | "warning"
  message: string
}

interface TokenSalesData {
  totalTokensSold: number
  lastUpdated: string
  transactions: any[]
}

export function PresaleCalculator() {
  const [ethAmount, setEthAmount] = useState("")
  const [g6cAmount, setG6cAmount] = useState("0")
  const [ethPrice, setEthPrice] = useState(0)
  const [priceChange24h, setPriceChange24h] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [lastUpdated, setLastUpdated] = useState("")
  const [dataSource, setDataSource] = useState("")
  const [toasts, setToasts] = useState<Toast[]>([])
  const [serverTokensSold, setServerTokensSold] = useState(0)
  const [lastTransactionHash, setLastTransactionHash] = useState<string | null>(null)

  const { address, isConnected } = useAccount()
  const { writeContract, isPending, data: transactionHash } = useWriteContract()
  const { connect, connectors } = useConnect()

  // Wait for transaction receipt to update server-side count
  const { isLoading: isTransactionLoading, isSuccess: isTransactionSuccess } = useWaitForTransactionReceipt({
    hash: transactionHash,
    query: {
      enabled: !!transactionHash,
    },
  })

  // Contract reads
  const {
    data: contractData,
    isLoading: contractLoading,
    refetch: refetchContract,
  } = useReadContracts({
    contracts: [
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "tokenPriceInUSDT",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "totalETHRaised",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "totalSold",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "saleActive",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "claimEnabled",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "HARD_CAP",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "SOFT_CAP",
      },
      {
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "getTokenPriceInETH",
      },
    ],
  })

  // User's pending tokens (only if connected)
  const { data: pendingTokens } = useReadContract({
    address: PRESALE_ADDRESS,
    abi: PRESALE_ABI,
    functionName: "pendingTokens",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  const fetchServerTokensSold = async () => {
    try {
      const response = await fetch("/api/token-sales", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })

      if (response.ok) {
        const data: TokenSalesData = await response.json()
        setServerTokensSold(data.totalTokensSold)
      }
    } catch (error) {
      console.error("Error fetching server tokens sold:", error)
    }
  }

  const updateServerTokensSold = async (tokensAmount: number, txHash: string, ethAmount: number) => {
    try {
      const response = await fetch("/api/token-sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tokensAmount,
          transactionHash: txHash,
          userAddress: address,
          ethAmount,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setServerTokensSold(data.totalTokensSold)
        showToast("success", `Server updated: ${data.totalTokensSold.toLocaleString()} total tokens sold`)
      } else {
        const errorData = await response.json()
        if (response.status !== 409) {
          // Don't show error for duplicate transactions
          showToast("warning", `Server update failed: ${errorData.error}`)
        }
      }
    } catch (error) {
      console.error("Error updating server tokens sold:", error)
      showToast("error", "Failed to update server-side token count")
    }
  }

  useEffect(() => {
    if (isTransactionSuccess && transactionHash && lastTransactionHash !== transactionHash) {
      const tokensAmount = Number(g6cAmount.replace(/,/g, ""))
      const ethAmountNum = Number(ethAmount)

      if (tokensAmount > 0) {
        updateServerTokensSold(tokensAmount, transactionHash, ethAmountNum)
        setLastTransactionHash(transactionHash)
      }
    }
  }, [isTransactionSuccess, transactionHash, g6cAmount, ethAmount, address, lastTransactionHash])

  useEffect(() => {
    fetchServerTokensSold()
  }, [])

  const tokenPriceUSDT = contractData?.[0]?.result ? Number(formatUnits(contractData[0].result as bigint, 18)) : 0.009
  const totalETHRaised = contractData?.[1]?.result ? Number(formatEther(contractData[1].result as bigint)) : 0
  const totalSold = contractData?.[2]?.result ? Number(formatUnits(contractData[2].result as bigint, 18)) : 0
  const saleActive = (contractData?.[3]?.result as boolean) ?? true
  const claimEnabled = (contractData?.[4]?.result as boolean) ?? false
  const hardCap = contractData?.[5]?.result ? Number(formatEther(contractData[5].result as bigint)) : 1000
  const softCap = contractData?.[6]?.result ? Number(formatEther(contractData[6].result as bigint)) : 100
  const tokenPriceETH = contractData?.[7]?.result ? Number(formatEther(contractData[7].result as bigint)) : 0
  const userPendingTokens = pendingTokens ? Number(formatUnits(pendingTokens as bigint, 18)) : 0

  // Calculate presale progress
  const progressPercentage = (totalETHRaised / hardCap) * 100
  const softCapReached = totalETHRaised >= softCap

  const showToast = (type: "success" | "error" | "warning", message: string) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newToast: Toast = { id, type, message }

    setToasts((prev) => [...prev, newToast])

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3000)
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const fetchEthPrice = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await fetch("/api/crypto-price", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      })

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

      const data = await response.json()
      if (data.error) setError(data.error)

      setEthPrice(data.ethPrice)
      setPriceChange24h(data.priceChange24h || 0)
      setLastUpdated(data.timestamp)
      setDataSource(data.source)
    } catch (err) {
      console.error("Error fetching ETH price:", err)
      setError("Failed to load ETH price")
      setEthPrice(3500)
      setPriceChange24h(0)
      setDataSource("fallback")
      setLastUpdated(new Date().toISOString())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEthPrice()
    const interval = setInterval(fetchEthPrice, 60000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (ethAmount && tokenPriceETH > 0) {
      const ethValue = Number.parseFloat(ethAmount)
      if (!isNaN(ethValue) && ethValue > 0) {
        const g6cTokens = ethValue / tokenPriceETH
        setG6cAmount(
          g6cTokens.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
        )
      } else {
        setG6cAmount("0")
      }
    } else {
      setG6cAmount("0")
    }
  }, [ethAmount, tokenPriceETH])

  const handleEthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setEthAmount(value)
    }
  }

  const formatTime = (timestamp: string) => {
    if (!timestamp) return ""
    return new Date(timestamp).toLocaleTimeString()
  }

  const handleConnectWallet = async () => {
    try {
      const connector = connectors[0]
      if (connector) {
        connect({ connector })
        showToast("success", "Wallet connection initiated!")
      } else {
        showToast("error", "No wallet connector available")
      }
    } catch (err) {
      console.error("Connect wallet error:", err)
      showToast("error", "Failed to connect wallet")
    }
  }

  const handleBuyTokens = async () => {
    try {
      if (!isConnected) {
        showToast("warning", "Please connect your wallet first")
        return
      }

      if (!saleActive) {
        showToast("warning", "Presale is not currently active")
        return
      }

      if (!ethAmount || Number(ethAmount) <= 0) {
        showToast("warning", "Please enter a valid ETH amount")
        return
      }

      const ethValue = Number(ethAmount)
      if (totalETHRaised + ethValue > hardCap) {
        showToast("warning", "This purchase would exceed the hard cap")
        return
      }

      writeContract({
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "buyTokens",
        value: parseEther(ethAmount),
      })

      showToast("success", "Transaction initiated successfully!")
    } catch (err) {
      console.error("Buy token error:", err)
      showToast("error", "Transaction failed. Please try again.")
    }
  }

  const handleClaimTokens = async () => {
    try {
      if (!isConnected) {
        showToast("warning", "Please connect your wallet first")
        return
      }

      if (!claimEnabled) {
        showToast("warning", "Token claiming is not yet enabled")
        return
      }

      if (userPendingTokens <= 0) {
        showToast("warning", "You have no tokens to claim")
        return
      }

      writeContract({
        address: PRESALE_ADDRESS,
        abi: PRESALE_ABI,
        functionName: "claimTokens",
      })

      showToast("success", "Claim transaction initiated!")
    } catch (err) {
      console.error("Claim tokens error:", err)
      showToast("error", "Claim failed. Please try again.")
    }
  }

  const getToastIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-400" />
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />
      default:
        return <AlertCircle className="w-5 h-5 text-blue-400" />
    }
  }

  const getToastStyles = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-900/90 border-green-500/50 text-green-100"
      case "error":
        return "bg-red-900/90 border-red-500/50 text-red-100"
      case "warning":
        return "bg-yellow-900/90 border-yellow-500/50 text-yellow-100"
      default:
        return "bg-blue-900/90 border-blue-500/50 text-blue-100"
    }
  }

  return (
    <div className="space-y-6 relative">
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 p-4 rounded-lg border backdrop-blur-sm shadow-lg transform transition-all duration-300 ease-in-out animate-in slide-in-from-right ${getToastStyles(toast.type)}`}
            style={{ minWidth: "300px" }}
          >
            {getToastIcon(toast.type)}
            <span className="flex-1 text-sm font-medium">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="text-gray-400 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Presale Status */}
      <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-600/30">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">Presale Status</h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${saleActive ? "bg-green-400" : "bg-red-400"}`} />
            <span className={`text-sm ${saleActive ? "text-green-400" : "text-red-400"}`}>
              {saleActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${
                softCapReached
                  ? "bg-gradient-to-r from-green-500 to-blue-500"
                  : "bg-gradient-to-r from-pink-500 to-orange-500"
              }`}
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Soft Cap: {softCap} ETH</span>
            <span>Hard Cap: {hardCap} ETH</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-sm text-gray-400">ETH Raised</div>
            <div className="text-lg font-bold text-blue-400">
              {contractLoading ? "Loading..." : `${totalETHRaised.toFixed(2)} ETH`}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-400">Tokens Sold</div>
            <div className="text-lg font-bold text-purple-400">
              {serverTokensSold.toLocaleString()} G6C
            </div>
          </div>
        </div>

        {/* {serverTokensSold > 0 && (
          <div className="mt-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-blue-300">Server Tracked Sales</div>
              <div className="text-lg font-bold text-blue-400">{serverTokensSold.toLocaleString()} G6C</div>
            </div>
          </div>
        )} */}
      </div>

      {/* ETH Price Display */}
      <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-gray-600/30">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm text-gray-400">Current ETH Price</div>
          <div className="flex items-center space-x-2">
            {dataSource === "fallback" && <AlertCircle className="w-4 h-4 text-yellow-500" />}
            <button
              onClick={() => {
                fetchEthPrice()
                refetchContract()
                fetchServerTokensSold() // Also refresh server data
              }}
              disabled={loading}
              className="text-gray-400 hover:text-white transition-colors disabled:opacity-50"
              title="Refresh price"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
        {loading ? (
          <div className="text-lg font-bold text-yellow-500">Loading...</div>
        ) : (
          <div>
            <div className="text-lg font-bold text-green-400">
              ${ethPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            {priceChange24h !== 0 && (
              <div
                className={`flex items-center justify-center text-sm mt-1 ${
                  priceChange24h >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {priceChange24h >= 0 ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                {priceChange24h >= 0 ? "+" : ""}
                {priceChange24h.toFixed(2)}% (24h)
              </div>
            )}
            <div className="text-xs text-gray-500 mt-1">
              {dataSource === "fallback" ? (
                <span className="text-yellow-400">Using fallback price</span>
              ) : (
                `Updated: ${formatTime(lastUpdated)}`
              )}
            </div>
          </div>
        )}
        {error && (
          <div className="text-xs text-red-400 mt-2 p-2 bg-red-900/20 rounded border border-red-500/30">{error}</div>
        )}
      </div>

      {/* Token Price and Stage Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
          <div className="text-sm text-gray-400 mb-1">Token Price</div>
          <div className="text-lg font-bold text-yellow-500">
            {contractLoading ? "Loading..." : `$${tokenPriceUSDT.toFixed(4)}`}
          </div>
        </div>
        <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30">
          <div className="text-sm text-gray-400 mb-1">Claim Status</div>
          <div className={`text-lg font-bold ${claimEnabled ? "text-green-400" : "text-orange-400"}`}>
            {contractLoading ? "Loading..." : claimEnabled ? "Enabled" : "Disabled"}
          </div>
        </div>
      </div>

      {/* User's Pending Tokens (if connected) */}
      {isConnected && (
        <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Your Pending Tokens</span>
          </div>
          <div className="text-xl font-bold text-blue-400">{userPendingTokens.toLocaleString()} G6C</div>
          {userPendingTokens > 0 && claimEnabled && (
            <Button
              onClick={handleClaimTokens}
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
              disabled={isPending}
            >
              {isPending ? "Claiming..." : "Claim Tokens"}
            </Button>
          )}
          {userPendingTokens > 0 && !claimEnabled && (
            <div className="flex items-center gap-2 mt-2 text-xs text-orange-400">
              <Clock className="w-3 h-3" />
              <span>Claiming will be enabled after presale ends</span>
            </div>
          )}
        </div>
      )}

      {/* Input Fields Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">You Pay (ETH)</label>
          <input
            type="text"
            value={ethAmount}
            onChange={handleEthChange}
            placeholder="0.1"
            className="w-full p-3 bg-gray-800/70 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none transition-colors"
            disabled={!saleActive}
          />
          {ethAmount && ethPrice > 0 && (
            <div className="text-xs text-gray-400 mt-1">
              ≈ $
              {(Number.parseFloat(ethAmount) * ethPrice).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              USD
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">You Get (G6C)</label>
          <input
            type="text"
            value={g6cAmount}
            readOnly
            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white cursor-not-allowed"
          />
          <div className="text-xs text-gray-400 mt-1">G6C Tokens</div>
        </div>
      </div>

      {/* Connect Wallet / Buy Button */}
      {!isConnected ? (
        <Button
          className="w-full py-4 rounded-lg font-semibold text-lg 
                    bg-transparent hover:bg-transparent 
                    border-transparent hover:border-transparent 
                    shadow-none hover:shadow-none"
        >
          <w3m-button />
        </Button>
      ) : (
        <Button
          onClick={handleBuyTokens}
          className={`w-full py-4 rounded-lg font-semibold text-lg disabled:opacity-50 ${
            saleActive
              ? "bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600"
              : "bg-gray-600 cursor-not-allowed"
          }`}
          disabled={
            !ethAmount ||
            Number.parseFloat(ethAmount) <= 0 ||
            loading ||
            isPending ||
            isTransactionLoading ||
            !saleActive
          }
        >
          {isPending || isTransactionLoading ? "Processing..." : saleActive ? "Buy G6C Now" : "Sale Inactive"}
        </Button>
      )}
    </div>
  )
}
