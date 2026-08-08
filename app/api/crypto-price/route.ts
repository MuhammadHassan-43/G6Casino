import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Using CoinGecko API with proper headers to avoid CORS
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true",
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "User-Agent": "G6Casino/1.0",
        },
        // Remove cache for now to test
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error(`CoinGecko API failed: ${response.status} ${response.statusText}`)
      throw new Error(`CoinGecko API failed: ${response.status}`)
    }

    const data = await response.json()
    console.log("CoinGecko response:", data) // Debug log

    if (!data.ethereum || !data.ethereum.usd) {
      console.error("Invalid response format:", data)
      throw new Error("Invalid response format from CoinGecko")
    }

    const ethPrice = data.ethereum.usd
    const priceChange24h = data.ethereum.usd_24h_change || 0
    const lastUpdated = data.ethereum.last_updated_at

    // Set CORS headers for the response
    const responseData = {
      ethPrice: ethPrice,
      priceChange24h: priceChange24h,
      lastUpdated: lastUpdated,
      source: "coingecko",
      timestamp: new Date().toISOString(),
    }

    return new NextResponse(JSON.stringify(responseData), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    })
  } catch (error) {
    console.error("Error fetching crypto price:", error)

    // Return a reasonable fallback price with CORS headers
    const fallbackData = {
      ethPrice: 3500, // Fallback ETH price
      priceChange24h: 0,
      source: "fallback",
      error: "Failed to fetch live price - using fallback",
      timestamp: new Date().toISOString(),
    }

    return new NextResponse(JSON.stringify(fallbackData), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    })
  }
}

// Handle OPTIONS request for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  })
}
