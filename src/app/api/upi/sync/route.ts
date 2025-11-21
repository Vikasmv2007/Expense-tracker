import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// UPI transaction sync endpoint
export async function POST(request: NextRequest) {
  try {
    const { userId, upiId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    // Get user's UPI accounts
    const upiAccounts = await db.paymentAccount.findMany({
      where: {
        userId,
        provider: 'upi',
        isActive: true
      }
    })

    if (upiAccounts.length === 0) {
      return NextResponse.json(
        { error: 'No UPI accounts found' },
        { status: 404 }
      )
    }

    // Mock transaction data for demonstration
    const mockTransactions = [
      {
        amount: 125.50,
        category: 'Food & Dining',
        date: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        notes: 'Coffee and snacks',
        transactionId: `UPI${Date.now()}4`,
        isPhonePeTransaction: false
      },
      {
        amount: 450.00,
        category: 'Shopping',
        date: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
        notes: 'Online purchase',
        transactionId: `UPI${Date.now()}5`,
        isPhonePeTransaction: false
      },
      {
        amount: 75.00,
        category: 'Transportation',
        date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        notes: 'Metro recharge',
        transactionId: `UPI${Date.now()}6`,
        isPhonePeTransaction: false
      },
      {
        amount: 200.00,
        category: 'Bills & Utilities',
        date: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        notes: 'Mobile bill payment',
        transactionId: `UPI${Date.now()}7`,
        isPhonePeTransaction: false
      },
      {
        amount: 89.99,
        category: 'Entertainment',
        date: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        notes: 'Movie tickets',
        transactionId: `UPI${Date.now()}8`,
        isPhonePeTransaction: false
      }
    ]

    // Add transactions to database
    const syncedExpenses = await Promise.all(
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
            paymentAccountId: upiAccounts[0].id // Use first UPI account
          }
        })
      })
    )

    return NextResponse.json({
      message: 'UPI transactions synced successfully',
      syncedExpenses,
      totalSynced: syncedExpenses.filter(expense => !expense.createdAt || expense.createdAt > new Date(Date.now() - 24 * 60 * 60 * 1000)).length
    })
  } catch (error) {
    console.error('UPI sync error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}