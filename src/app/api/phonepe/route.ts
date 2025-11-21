import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// PhonePe API integration (mock implementation)
// In a real app, you would integrate with actual PhonePe APIs

export async function POST(request: NextRequest) {
  try {
    const { userId, phoneNumber, upiId, action } = await request.json()

    if (!userId || !phoneNumber) {
      return NextResponse.json(
        { error: 'User ID and phone number are required' },
        { status: 400 }
      )
    }

    // Mock PhonePe API responses
    if (action === 'link') {
      // Simulate linking PhonePe account
      const mockPhonePeData = {
        userId,
        provider: 'phonepe',
        accountName: `PhonePe - ${phoneNumber}`,
        phoneNumber,
        upiId: upiId || `${phoneNumber}@ybl`,
        bankName: 'Mock Bank',
        accountNumber: `XXXX${phoneNumber.slice(-4)}`
      }

      // Check if account already exists
      const existingAccount = await db.paymentAccount.findFirst({
        where: {
          userId,
          provider: 'phonepe',
          phoneNumber
        }
      })

      if (existingAccount) {
        return NextResponse.json({
          message: 'PhonePe account already linked',
          paymentAccount: existingAccount
        })
      }

      // Create new payment account
      const paymentAccount = await db.paymentAccount.create({
        data: mockPhonePeData
      })

      return NextResponse.json({
        message: 'PhonePe account linked successfully',
        paymentAccount
      })
    }

    if (action === 'sync') {
      // Simulate syncing transactions from PhonePe
      const mockTransactions = [
        {
          amount: 250.00,
          category: 'Food & Dining',
          date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
          notes: 'Restaurant payment via PhonePe',
          transactionId: `PP${Date.now()}1`,
          isPhonePeTransaction: true
        },
        {
          amount: 120.00,
          category: 'Transportation',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          notes: 'Cab ride via PhonePe',
          transactionId: `PP${Date.now()}2`,
          isPhonePeTransaction: true
        },
        {
          amount: 450.00,
          category: 'Shopping',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          notes: 'Online shopping via PhonePe',
          transactionId: `PP${Date.now()}3`,
          isPhonePeTransaction: true
        }
      ]

      // Get the user's PhonePe account
      const phonePeAccount = await db.paymentAccount.findFirst({
        where: {
          userId,
          provider: 'phonepe',
          isActive: true
        }
      })

      if (!phonePeAccount) {
        return NextResponse.json(
          { error: 'No PhonePe account found' },
          { status: 404 }
        )
      }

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
              paymentAccountId: phonePeAccount.id
            }
          })
        })
      )

      return NextResponse.json({
        message: 'PhonePe transactions synced successfully',
        syncedExpenses
      })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )
  } catch (error) {
    console.error('PhonePe API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}