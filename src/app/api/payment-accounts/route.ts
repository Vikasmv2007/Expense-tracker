import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET all payment accounts for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const paymentAccounts = await db.paymentAccount.findMany({
      where: { userId, isActive: true },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(paymentAccounts)
  } catch (error) {
    console.error('Get payment accounts error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST new payment account
export async function POST(request: NextRequest) {
  try {
    const { userId, provider, accountName, phoneNumber, upiId, accountNumber, bankName, ifscCode, accountHolderName, accountType } = await request.json()

    if (!userId || !provider || !accountName) {
      return NextResponse.json(
        { error: 'User ID, provider, and account name are required' },
        { status: 400 }
      )
    }

    const paymentAccount = await db.paymentAccount.create({
      data: {
        userId,
        provider,
        accountName,
        phoneNumber,
        upiId,
        accountNumber,
        bankName,
        ifscCode,
        accountHolderName,
        accountType
      }
    })

    return NextResponse.json({
      message: 'Payment account added successfully',
      paymentAccount
    })
  } catch (error) {
    console.error('Create payment account error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}