'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Smartphone, Plus, RefreshCw, Trash2, CheckCircle, AlertCircle, IndianRupee, Building2 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import PhonePeIcon from './PhonePeIcon'
import BankIcon from './BankIcon'
import UPIConnector from './UPIConnector'

interface PaymentAccount {
  id: string
  provider: string
  accountName: string
  phoneNumber?: string
  upiId?: string
  accountNumber?: string
  bankName?: string
  isActive: boolean
  createdAt: string
}

export default function PaymentAccountsManager() {
  const { user } = useAuth()
  const [paymentAccounts, setPaymentAccounts] = useState<PaymentAccount[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showPhonePeDialog, setShowPhonePeDialog] = useState(false)
  const [showBankDialog, setShowBankDialog] = useState(false)
  const [showUPIConnector, setShowUPIConnector] = useState(false)
  const [syncingPhonePe, setSyncingPhonePe] = useState(false)
  const [syncingUPI, setSyncingUPI] = useState(false)
  const [linkingBank, setLinkingBank] = useState(false)
  const [formData, setFormData] = useState({
    provider: '',
    accountName: '',
    phoneNumber: '',
    upiId: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    accountHolderName: '',
    accountType: 'savings'
  })

  useEffect(() => {
    if (user) {
      loadPaymentAccounts()
    }
  }, [user])

  const loadPaymentAccounts = async () => {
    try {
      const response = await fetch(`/api/payment-accounts?userId=${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setPaymentAccounts(data)
      }
    } catch (error) {
      console.error('Failed to load payment accounts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/payment-accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          userId: user?.id
        })
      })

      if (response.ok) {
        await loadPaymentAccounts()
        setShowAddDialog(false)
        setFormData({
          provider: '',
          accountName: '',
          phoneNumber: '',
          upiId: '',
          accountNumber: '',
          bankName: ''
        })
      }
    } catch (error) {
      console.error('Failed to add payment account:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLinkBankAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    setLinkingBank(true)

    try {
      const response = await fetch('/api/payment-accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          provider: 'bank',
          accountName: formData.accountName,
          accountNumber: formData.accountNumber,
          bankName: formData.bankName,
          ifscCode: formData.ifscCode,
          accountHolderName: formData.accountHolderName,
          accountType: formData.accountType
        })
      })

      if (response.ok) {
        await loadPaymentAccounts()
        setShowBankDialog(false)
        setFormData({
          provider: '',
          accountName: '',
          phoneNumber: '',
          upiId: '',
          accountNumber: '',
          bankName: '',
          ifscCode: '',
          accountHolderName: '',
          accountType: 'savings'
        })
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to link bank account')
      }
    } catch (error) {
      console.error('Failed to link bank account:', error)
      alert('Failed to link bank account. Please try again.')
    } finally {
      setLinkingBank(false)
    }
  }

  const handleLinkPhonePe = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/phonepe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          phoneNumber: formData.phoneNumber,
          upiId: formData.upiId,
          action: 'link'
        })
      })

      if (response.ok) {
        await loadPaymentAccounts()
        setShowPhonePeDialog(false)
        setFormData({
          provider: '',
          accountName: '',
          phoneNumber: '',
          upiId: '',
          accountNumber: '',
          bankName: ''
        })
      }
    } catch (error) {
      console.error('Failed to link PhonePe account:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSyncPhonePe = async () => {
    setSyncingPhonePe(true)

    try {
      const response = await fetch('/api/phonepe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          action: 'sync'
        })
      })

      if (response.ok) {
        const data = await response.json()
        // Refresh the expenses list
        window.location.reload()
      }
    } catch (error) {
      console.error('Failed to sync PhonePe transactions:', error)
    } finally {
      setSyncingPhonePe(false)
    }
  }

  const handleSyncUPI = async () => {
    setSyncingUPI(true)

    try {
      const response = await fetch('/api/upi/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id
        })
      })

      if (response.ok) {
        const data = await response.json()
        // Refresh the expenses list
        window.location.reload()
      }
    } catch (error) {
      console.error('Failed to sync UPI transactions:', error)
    } finally {
      setSyncingUPI(false)
    }
  }

  const getProviderIcon = (provider: string) => {
    switch (provider.toLowerCase()) {
      case 'phonepe':
        return <PhonePeIcon size={32} className="rounded-lg" />
      case 'gpay':
        return <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
          <IndianRupee className="w-5 h-5 text-white" />
        </div>
      case 'paytm':
        return <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <IndianRupee className="w-5 h-5 text-white" />
        </div>
      case 'bank':
        return <BankIcon size={32} className="rounded-lg" />
      case 'upi':
        return <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Smartphone className="w-5 h-5 text-white" />
        </div>
      case 'card':
        return <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Smartphone className="w-5 h-5 text-white" />
        </div>
      default:
        return <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
          <Smartphone className="w-5 h-5 text-white" />
        </div>
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Payment Accounts</h2>
          <p className="text-blue-700">Manage your payment methods and sync transactions</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Dialog open={showUPIConnector} onOpenChange={setShowUPIConnector}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                <Smartphone className="w-4 h-4 mr-2" />
                Connect UPI
              </Button>
            </DialogTrigger>
            <DialogContent className="border-blue-200 max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-blue-900">Connect UPI Account</DialogTitle>
                <DialogDescription className="text-blue-700">
                  Link your UPI account to automatically sync transactions
                </DialogDescription>
              </DialogHeader>
              <UPIConnector />
            </DialogContent>
          </Dialog>

          <Dialog open={showPhonePeDialog} onOpenChange={setShowPhonePeDialog}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Smartphone className="w-4 h-4 mr-2" />
                Link PhonePe
              </Button>
            </DialogTrigger>
            <DialogContent className="border-purple-200">
              <DialogHeader>
                <DialogTitle className="text-blue-900">Link PhonePe Account</DialogTitle>
                <DialogDescription className="text-blue-700">
                  Connect your PhonePe account to automatically sync transactions
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleLinkPhonePe} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phonepe-phone" className="text-blue-900">Phone Number</Label>
                  <Input
                    id="phonepe-phone"
                    type="tel"
                    placeholder="Enter your PhonePe number"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="border-purple-200 focus:border-purple-500"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phonepe-upi" className="text-blue-900">UPI ID (Optional)</Label>
                  <Input
                    id="phonepe-upi"
                    type="text"
                    placeholder="your-upi@ybl"
                    value={formData.upiId}
                    onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                    className="border-purple-200 focus:border-purple-500"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowPhonePeDialog(false)}
                    className="border-purple-200 text-purple-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    {isSubmitting ? 'Linking...' : 'Link Account'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showBankDialog} onOpenChange={setShowBankDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gray-700 hover:bg-gray-800 text-white">
                <Building2 className="w-4 h-4 mr-2" />
                Link Bank Account
              </Button>
            </DialogTrigger>
            <DialogContent className="border-gray-200 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-blue-900">Link Bank Account</DialogTitle>
                <DialogDescription className="text-blue-700">
                  Add your bank account details for expense tracking
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleLinkBankAccount} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="account-holder-name" className="text-blue-900">Account Holder Name</Label>
                    <Input
                      id="account-holder-name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.accountHolderName}
                      onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                      className="border-gray-200 focus:border-gray-500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bank-account-name" className="text-blue-900">Account Name</Label>
                    <Input
                      id="bank-account-name"
                      type="text"
                      placeholder="My Savings Account"
                      value={formData.accountName}
                      onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                      className="border-gray-200 focus:border-gray-500"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bank-name" className="text-blue-900">Bank Name</Label>
                    <Select
                      value={formData.bankName}
                      onValueChange={(value) => setFormData({ ...formData, bankName: value })}
                    >
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="Select bank" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="State Bank of India">State Bank of India</SelectItem>
                        <SelectItem value="HDFC Bank">HDFC Bank</SelectItem>
                        <SelectItem value="ICICI Bank">ICICI Bank</SelectItem>
                        <SelectItem value="Punjab National Bank">Punjab National Bank</SelectItem>
                        <SelectItem value="Bank of Baroda">Bank of Baroda</SelectItem>
                        <SelectItem value="Canara Bank">Canara Bank</SelectItem>
                        <SelectItem value="Axis Bank">Axis Bank</SelectItem>
                        <SelectItem value="Kotak Mahindra Bank">Kotak Mahindra Bank</SelectItem>
                        <SelectItem value="Union Bank of India">Union Bank of India</SelectItem>
                        <SelectItem value="Bank of India">Bank of India</SelectItem>
                        <SelectItem value="Indian Bank">Indian Bank</SelectItem>
                        <SelectItem value="Central Bank of India">Central Bank of India</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="account-type" className="text-blue-900">Account Type</Label>
                    <Select
                      value={formData.accountType}
                      onValueChange={(value) => setFormData({ ...formData, accountType: value })}
                    >
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="Select account type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="savings">Savings</SelectItem>
                        <SelectItem value="current">Current</SelectItem>
                        <SelectItem value="salary">Salary</SelectItem>
                        <SelectItem value="fixed-deposit">Fixed Deposit</SelectItem>
                        <SelectItem value="recurring-deposit">Recurring Deposit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="account-number" className="text-blue-900">Account Number</Label>
                    <Input
                      id="account-number"
                      type="text"
                      placeholder="1234567890123456"
                      value={formData.accountNumber}
                      onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                      className="border-gray-200 focus:border-gray-500"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ifsc-code" className="text-blue-900">IFSC Code</Label>
                    <Input
                      id="ifsc-code"
                      type="text"
                      placeholder="SBIN0001234"
                      value={formData.ifscCode}
                      onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value.toUpperCase() })}
                      className="border-gray-200 focus:border-gray-500"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowBankDialog(false)}
                    className="border-gray-200 text-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={linkingBank}
                    className="bg-gray-700 hover:bg-gray-800 text-white"
                  >
                    {linkingBank ? 'Linking...' : 'Link Bank Account'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Account
              </Button>
            </DialogTrigger>
            <DialogContent className="border-blue-200">
              <DialogHeader>
                <DialogTitle className="text-blue-900">Add Payment Account</DialogTitle>
                <DialogDescription className="text-blue-700">
                  Add a new payment account to track expenses
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddAccount} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="provider" className="text-blue-900">Provider</Label>
                  <Select
                    value={formData.provider}
                    onValueChange={(value) => setFormData({ ...formData, provider: value })}
                  >
                    <SelectTrigger className="border-blue-200">
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phonepe">PhonePe</SelectItem>
                      <SelectItem value="gpay">Google Pay</SelectItem>
                      <SelectItem value="paytm">Paytm</SelectItem>
                      <SelectItem value="upi">Other UPI</SelectItem>
                      <SelectItem value="bank">Bank Account</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountName" className="text-blue-900">Account Name</Label>
                  <Input
                    id="accountName"
                    type="text"
                    placeholder="My Personal Account"
                    value={formData.accountName}
                    onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                    className="border-blue-200 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber" className="text-blue-900">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="Enter phone number"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="border-blue-200 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upiId" className="text-blue-900">UPI ID</Label>
                  <Input
                    id="upiId"
                    type="text"
                    placeholder="your-upi@bank"
                    value={formData.upiId}
                    onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                    className="border-blue-200 focus:border-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddDialog(false)}
                    className="border-blue-200 text-blue-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {isSubmitting ? 'Adding...' : 'Add Account'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* UPI Sync Section */}
      {paymentAccounts.some(acc => acc.provider === 'upi') && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">UPI Sync</h3>
                  <p className="text-blue-700 text-sm">Automatically sync your UPI transactions</p>
                </div>
              </div>
              <Button
                onClick={handleSyncUPI}
                disabled={syncingUPI}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                {syncingUPI ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync Now
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* PhonePe Sync Section */}
      {paymentAccounts.some(acc => acc.provider === 'phonepe') && (
        <Card className="border-purple-200 bg-purple-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-purple-900">PhonePe Sync</h3>
                  <p className="text-purple-700 text-sm">Automatically sync your PhonePe transactions</p>
                </div>
              </div>
              <Button
                onClick={handleSyncPhonePe}
                disabled={syncingPhonePe}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {syncingPhonePe ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync Now
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Payment Accounts List */}
      <div className="grid gap-4">
        {isLoading ? (
          <div className="text-center py-8 text-blue-700">Loading payment accounts...</div>
        ) : paymentAccounts.length === 0 ? (
          <Card className="border-blue-200 bg-white/80 backdrop-blur">
            <CardContent className="p-8 text-center">
              <Building2 className="w-16 h-16 mx-auto mb-4 text-blue-300" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">No Payment Accounts</h3>
              <p className="text-blue-700 mb-6">Add your first payment account to start tracking expenses</p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button
                  onClick={() => setShowUPIConnector(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  Connect UPI
                </Button>
                <Button
                  onClick={() => setShowPhonePeDialog(true)}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  Link PhonePe
                </Button>
                <Button
                  onClick={() => setShowBankDialog(true)}
                  className="bg-gray-700 hover:bg-gray-800 text-white"
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Link Bank Account
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          paymentAccounts.map((account) => (
            <Card key={account.id} className="border-blue-200 bg-white/80 backdrop-blur hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {getProviderIcon(account.provider)}
                    <div>
                      <h3 className="font-semibold text-blue-900">{account.accountName}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {account.provider.toUpperCase()}
                        </Badge>
                        {account.isPhonePeTransaction && (
                          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                            <RefreshCw className="w-3 h-3 mr-1" />
                            Auto-sync
                          </Badge>
                        )}
                      </div>
                      {account.phoneNumber && (
                        <p className="text-blue-700 text-sm mt-1">📱 {account.phoneNumber}</p>
                      )}
                      {account.upiId && (
                        <p className="text-blue-700 text-sm">💳 {account.upiId}</p>
                      )}
                      {account.accountNumber && (
                        <p className="text-blue-700 text-sm">🏦 ****{account.accountNumber.slice(-4)}</p>
                      )}
                      {account.bankName && (
                        <p className="text-blue-700 text-sm">🏦 {account.bankName}</p>
                      )}
                      {account.ifscCode && (
                        <p className="text-blue-700 text-sm">📋 {account.ifscCode}</p>
                      )}
                      {account.accountHolderName && (
                        <p className="text-blue-700 text-sm">👤 {account.accountHolderName}</p>
                      )}
                      {account.accountType && (
                        <p className="text-blue-700 text-sm">📄 {account.accountType.charAt(0).toUpperCase() + account.accountType.slice(1)} Account</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {account.isActive ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}