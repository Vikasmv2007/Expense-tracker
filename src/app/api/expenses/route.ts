import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET all expenses for a user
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

    const expenses = await db.expense.findMany({
      where: { userId },
      orderBy: { date: 'desc' }
    })

    return NextResponse.json(expenses)
  } catch (error) {
    console.error('Get expenses error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST new expense
export async function POST(request: NextRequest) {
  try {
    const { amount, category, date, notes, userId } = await request.json()

    if (!amount || !category || !date || !userId) {
      return NextResponse.json(
        { error: 'Amount, category, date, and userId are required' },
        { status: 400 }
      )
    }

    const expense = await db.expense.create({
      data: {
        amount: parseFloat(amount),
        category,
        date: new Date(date),
        notes: notes || '',
        userId
      }
    })

    return NextResponse.json({
      message: 'Expense created successfully',
      expense
    })
  } catch (error) {
    console.error('Create expense error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}