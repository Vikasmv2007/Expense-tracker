import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// DELETE expense
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const expenseId = params.id

    const expense = await db.expense.delete({
      where: { id: expenseId }
    })

    return NextResponse.json({
      message: 'Expense deleted successfully',
      expense
    })
  } catch (error) {
    console.error('Delete expense error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT update expense
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const expenseId = params.id
    const { amount, category, date, notes } = await request.json()

    const expense = await db.expense.update({
      where: { id: expenseId },
      data: {
        amount: parseFloat(amount),
        category,
        date: new Date(date),
        notes: notes || ''
      }
    })

    return NextResponse.json({
      message: 'Expense updated successfully',
      expense
    })
  } catch (error) {
    console.error('Update expense error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}