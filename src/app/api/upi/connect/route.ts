import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// UPI connection endpoint
export async function POST(request: NextRequest) {
  try {
    const { userId, method, appName, upiId, phoneNumber } = await request.json()

    if (!userId || !method || !upiId) {
      return NextResponse.json(
        { error: 'User ID, method, and UPI ID are required' },
        { status: 400 }
      )
    }

    // Validate UPI ID format
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/
    if (!upiRegex.test(upiId)) {
      return NextResponse.json(
        { error: 'Invalid UPI ID format' },
        { status: 400 }
      )
    }

    // Check if UPI account already exists
    const existingAccount = await db.paymentAccount.findFirst({
      where: {
        userId,
        provider: 'upi',
        upiId
      }
    })

    if (existingAccount) {
      return NextResponse.json({
        message: 'UPI account already linked',
        paymentAccount: existingAccount
      })
    }

    let paymentAccount
    let qrCode = null

    switch (method) {
      case 'app':
        // Create UPI account for app-based connection
        paymentAccount = await db.paymentAccount.create({
          data: {
            userId,
            provider: 'upi',
            accountName: `${appName} - ${upiId}`,
            upiId,
            phoneNumber,
            accountType: 'upi'
          }
        })
        break

      case 'qr':
        // Generate QR code (mock implementation)
        qrCode = `upi://pay?pa=${upiId}&pn=ExpenseTracker&am=1&cu=INR&tn=UPI%20Connection`
        
        // Create UPI account
        paymentAccount = await db.paymentAccount.create({
          data: {
            userId,
            provider: 'upi',
            accountName: `UPI - ${upiId}`,
            upiId,
            phoneNumber,
            accountType: 'upi'
          }
        })
        break

      case 'upi-id':
        // Direct UPI ID connection
        paymentAccount = await db.paymentAccount.create({
          data: {
            userId,
            provider: 'upi',
            accountName: `UPI - ${upiId}`,
            upiId,
            phoneNumber,
            accountType: 'upi'
          }
        })
        break

      default:
        return NextResponse.json(
          { error: 'Invalid connection method' },
          { status: 400 }
        )
    }

    // Simulate transaction sync after successful connection
    await syncUPITransactions(userId, paymentAccount.id, upiId)

    return NextResponse.json({
      message: 'UPI account connected successfully',
      paymentAccount,
      qrCode
    })
  } catch (error) {
    console.error('UPI connection error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Sync UPI transactions (mock implementation)
async function syncUPITransactions(userId: string, paymentAccountId: string, upiId: string) {
  try {
    // Mock transaction data for demonstration
    const mockTransactions = [
      {
        amount: 150.00,
        category: 'Food & Dining',
        date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
        notes: 'Lunch payment via UPI',
        transactionId: `UPI${Date.now()}1`,
        isPhonePeTransaction: false
      },
      {
        amount: 85.00,
        category: 'Transportation',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        notes: 'Auto-rickshaw via UPI',
        transactionId: `UPI${Date.now()}2`,
        isPhonePeTransaction: false
      },
      {
        amount: 299.00,
        category: 'Shopping',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        notes: 'Grocery shopping via UPI',
        transactionId: `UPI${Date.now()}3`,
        isPhonePeTransaction: false
      }
    ]

    // Add transactions to database
    await Promise.all(
      mockTransactions.map(async (transaction) => {
        // Check if transaction already exists
        const existingExpense = await db.expense.findFirst({
          where: {
            transactionId: transaction.transactionId
          }
        })

        if (existingExpense) {
          return existingExpense
        }

        return await db.expense.create({
          data: {
            ...transaction,
            userId,
            paymentAccountId
          }
        })
      })
    )

    console.log(`Synced ${mockTransactions.length} UPI transactions for ${upiId}`)
  } catch (error) {
    console.error('Error syncing UPI transactions:', error)
  }
}