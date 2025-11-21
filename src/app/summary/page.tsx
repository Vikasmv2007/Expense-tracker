'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wallet, TrendingUp, BarChart3, ArrowLeft, Download } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { format } from 'date-fns'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'

interface SummaryData {
  totalSpending: number
  categoryTotals: Record<string, number>
  monthlyTotals: Record<string, number>
  recentExpenses: Array<{
    id: string
    amount: number
    category: string
    date: string
    notes: string
  }>
  totalExpenses: number
}

const COLORS = ['#3B82F6', '#F59E0B', '#10B981', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#6B7280']

export default function Summary() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [summaryData, setSummaryData] = useState<SummaryData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/')
      return
    }
    loadSummaryData()
  }, [user, router])

  const loadSummaryData = async () => {
    try {
      const response = await fetch(`/api/summary?userId=${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setSummaryData(data)
      }
    } catch (error) {
      console.error('Failed to load summary data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
  }

  const downloadCSV = () => {
    if (!summaryData) return

    const csvContent = [
      ['Date', 'Category', 'Amount', 'Notes'],
      ...summaryData.recentExpenses.map(expense => [
        format(new Date(expense.date), 'yyyy-MM-dd'),
        expense.category,
        expense.amount.toString(),
        expense.notes || ''
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading summary...</div>
  }

  if (!summaryData) {
    return <div className="flex items-center justify-center min-h-screen">No data available</div>
  }

  // Prepare data for charts
  const pieData = Object.entries(summaryData.categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount
  }))

  const barData = Object.entries(summaryData.monthlyTotals).map(([month, amount]) => ({
    month,
    amount
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => window.location.href = '/dashboard'}
              className="border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="p-3 bg-blue-600 rounded-2xl">
              <BarChart3 className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Expense Summary</h1>
              <p className="text-blue-700">Financial insights for {user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={downloadCSV}
              className="border-green-200 text-green-700 hover:bg-green-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CSV
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/dashboard'}
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              Logout
            </Button>
          </div>
        </header>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-700 text-sm">Total Spending</p>
                  <p className="text-2xl font-bold text-blue-900">${summaryData.totalSpending.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-700 text-sm">Total Expenses</p>
                  <p className="text-2xl font-bold text-blue-900">{summaryData.totalExpenses}</p>
                </div>
                <Wallet className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-700 text-sm">Categories</p>
                  <p className="text-2xl font-bold text-blue-900">{Object.keys(summaryData.categoryTotals).length}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-700 text-sm">Average Expense</p>
                  <p className="text-2xl font-bold text-blue-900">
                    ${summaryData.totalExpenses > 0 ? (summaryData.totalSpending / summaryData.totalExpenses).toFixed(2) : '0.00'}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-blue-900">Spending by Category</CardTitle>
              <CardDescription className="text-blue-700">
                Breakdown of your expenses across different categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-blue-700">
                  No data available for chart
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-blue-900">Monthly Spending</CardTitle>
              <CardDescription className="text-blue-700">
                Your spending trends over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                    <Legend />
                    <Bar dataKey="amount" fill="#3B82F6" name="Amount" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-blue-700">
                  No data available for chart
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Category Breakdown */}
        <Card className="border-blue-200 bg-white/80 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle className="text-blue-900">Category Breakdown</CardTitle>
            <CardDescription className="text-blue-700">
              Detailed view of your spending by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(summaryData.categoryTotals)
                .sort(([, a], [, b]) => b - a)
                .map(([category, amount], index) => (
                  <div key={category} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="font-medium text-blue-900">{category}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-900">${amount.toFixed(2)}</p>
                      <p className="text-sm text-blue-700">
                        {((amount / summaryData.totalSpending) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Expenses */}
        <Card className="border-blue-200 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-blue-900">Recent Expenses</CardTitle>
            <CardDescription className="text-blue-700">
              Your latest expense entries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {summaryData.recentExpenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="text-blue-700">
                      {format(new Date(expense.date), 'MMM dd, yyyy')}
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {expense.category}
                    </Badge>
                    <div className="text-blue-700 max-w-xs truncate">
                      {expense.notes || 'No notes'}
                    </div>
                  </div>
                  <div className="font-bold text-blue-900">
                    ${expense.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}