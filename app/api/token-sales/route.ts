import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const DATA_FILE = path.join(process.cwd(), "data", "token-sales.json")

// Ensure data directory exists
async function ensureDataDirectory() {
  const dataDir = path.dirname(DATA_FILE)
  try {
    await fs.access(dataDir)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
  }
}

// Read token sales data
async function readTokenSalesData() {
  try {
    await ensureDataDirectory()
    const data = await fs.readFile(DATA_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    // If file doesn't exist, create it with initial data
    const initialData = {
      totalTokensSold: 960,
      lastUpdated: new Date().toISOString(),
      transactions: [],
    }
    await writeTokenSalesData(initialData)
    return initialData
  }
}

// Write token sales data
async function writeTokenSalesData(data: any) {
  await ensureDataDirectory()
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2))
}

// GET - Fetch current token sales data
export async function GET() {
  try {
    const data = await readTokenSalesData()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error reading token sales data:", error)
    return NextResponse.json({ error: "Failed to read token sales data" }, { status: 500 })
  }
}

// POST - Update token sales (when a purchase is successful)
export async function POST(request: NextRequest) {
  try {
    const { tokensAmount, transactionHash, userAddress, ethAmount } = await request.json()

    if (!tokensAmount || !transactionHash) {
      return NextResponse.json({ error: "Missing required fields: tokensAmount, transactionHash" }, { status: 400 })
    }

    const data = await readTokenSalesData()

    // Check if transaction already exists to prevent double counting
    const existingTransaction = data.transactions.find((tx: any) => tx.transactionHash === transactionHash)

    if (existingTransaction) {
      return NextResponse.json({ error: "Transaction already recorded" }, { status: 409 })
    }

    // Add new transaction
    const newTransaction = {
      transactionHash,
      tokensAmount: Number(tokensAmount),
      ethAmount: Number(ethAmount) || 0,
      userAddress: userAddress || "unknown",
      timestamp: new Date().toISOString(),
    }

    data.transactions.push(newTransaction)
    data.totalTokensSold += Number(tokensAmount)
    data.lastUpdated = new Date().toISOString()

    await writeTokenSalesData(data)

    return NextResponse.json({
      success: true,
      totalTokensSold: data.totalTokensSold,
      transaction: newTransaction,
    })
  } catch (error) {
    console.error("Error updating token sales:", error)
    return NextResponse.json({ error: "Failed to update token sales data" }, { status: 500 })
  }
}
