'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Smartphone, QrCode, CheckCircle, AlertCircle, RefreshCw, Link2, Shield } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface UPIApp {
  id: string
  name: string
  packageName: string
  icon: string
  color: string
}

const UPI_APPS: UPIApp[] = [
  { id: 'phonepe', name: 'PhonePe', packageName: 'com.phonepe.app', icon: '📱', color: 'purple' },
  { id: 'gpay', name: 'Google Pay', packageName: 'com.google.android.apps.nbu.paisa.user', icon: '💳', color: 'green' },
  { id: 'paytm', name: 'Paytm', packageName: 'net.one97.paytm', icon: '💰', color: 'blue' },
  { id: 'upi', name: 'BHIM UPI', packageName: 'in.org.npci.upiapp', icon: '🇮🇳', color: 'orange' },
  { id: 'amazonpay', name: 'Amazon Pay', packageName: 'in.amazon.mShop.android.shopping', icon: '🛒', color: 'yellow' },
  { id: 'mobikwik', name: 'MobiKwik', packageName: 'com.mobikwik_new', icon: '💸', color: 'red' }
]

export default function UPIConnector() {
  const { user } = useAuth()
  const [selectedApp, setSelectedApp] = useState<string>('')
  const [upiId, setUpiId] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'success' | 'error'>('idle')
  const [qrCode, setQrCode] = useState<string>('')
  const [showQR, setShowQR] = useState(false)

  const handleUPIConnect = async (method: 'app' | 'qr' | 'upi-id') => {
    if (!user) return
    
    setIsConnecting(true)
    setConnectionStatus('connecting')

    try {
      let response
      
      switch (method) {
        case 'app':
          response = await fetch('/api/upi/connect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user.id,
              method: 'app',
              appName: selectedApp,
              phoneNumber,
              upiId
            })
          })
          break
          
        case 'qr':
          response = await fetch('/api/upi/connect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user.id,
              method: 'qr',
              upiId
            })
          })
          break
          
        case 'upi-id':
          response = await fetch('/api/upi/connect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user.id,
              method: 'upi-id',
              upiId,
              phoneNumber
            })
          })
          break
      }

      if (response.ok) {
        const data = await response.json()
        setConnectionStatus('success')
        
        if (method === 'qr' && data.qrCode) {
          setQrCode(data.qrCode)
          setShowQR(true)
        }
        
        // Reset form after successful connection
        setTimeout(() => {
          setConnectionStatus('idle')
          setSelectedApp('')
          setUpiId('')
          setPhoneNumber('')
        }, 3000)
      } else {
        const error = await response.json()
        setConnectionStatus('error')
        setTimeout(() => setConnectionStatus('idle'), 3000)
      }
    } catch (error) {
      console.error('UPI connection error:', error)
      setConnectionStatus('error')
      setTimeout(() => setConnectionStatus('idle'), 3000)
    } finally {
      setIsConnecting(false)
    }
  }

  const generateQRCode = () => {
    // Generate a mock QR code for demonstration
    const qrData = `upi://pay?pa=${upiId}&pn=ExpenseTracker&am=1&cu=INR`
    setQrCode(qrData)
    setShowQR(true)
  }

  const validateUPIId = (id: string) => {
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/
    return upiRegex.test(id)
  }

  const getAppColor = (color: string) => {
    const colors = {
      purple: 'bg-purple-600 hover:bg-purple-700',
      green: 'bg-green-600 hover:bg-green-700',
      blue: 'bg-blue-600 hover:bg-blue-700',
      orange: 'bg-orange-600 hover:bg-orange-700',
      yellow: 'bg-yellow-600 hover:bg-yellow-700',
      red: 'bg-red-600 hover:bg-red-700'
    }
    return colors[color as keyof typeof colors] || 'bg-gray-600 hover:bg-gray-700'
  }

  return (
    <div className="space-y-6">
      <Card className="border-blue-200 bg-white/80 backdrop-blur">
        <CardHeader>
          <CardTitle className="text-blue-900 flex items-center gap-2">
            <Link2 className="w-5 h-5" />
            UPI Connection
          </CardTitle>
          <CardDescription className="text-blue-700">
            Connect your UPI apps to automatically sync transactions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Connection Status */}
          {connectionStatus !== 'idle' && (
            <div className={`p-4 rounded-lg border ${
              connectionStatus === 'success' 
                ? 'bg-green-50 border-green-200 text-green-800' 
                : connectionStatus === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}>
              <div className="flex items-center gap-2">
                {connectionStatus === 'success' && <CheckCircle className="w-5 h-5" />}
                {connectionStatus === 'error' && <AlertCircle className="w-5 h-5" />}
                {connectionStatus === 'connecting' && <RefreshCw className="w-5 h-5 animate-spin" />}
                <span className="font-medium">
                  {connectionStatus === 'success' && 'UPI Connected Successfully!'}
                  {connectionStatus === 'error' && 'Connection Failed. Please try again.'}
                  {connectionStatus === 'connecting' && 'Connecting to UPI...'}
                </span>
              </div>
            </div>
          )}

          {/* UPI App Selection */}
          <div className="space-y-4">
            <Label className="text-blue-900 font-medium">Select UPI App</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {UPI_APPS.map((app) => (
                <Button
                  key={app.id}
                  variant={selectedApp === app.id ? "default" : "outline"}
                  className={`h-20 flex flex-col gap-2 ${
                    selectedApp === app.id 
                      ? getAppColor(app.color) + ' text-white' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedApp(app.id)}
                >
                  <span className="text-2xl">{app.icon}</span>
                  <span className="text-xs">{app.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* UPI Details Form */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="upi-id" className="text-blue-900">UPI ID</Label>
              <Input
                id="upi-id"
                type="text"
                placeholder="your-upi@bank"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value.toLowerCase())}
                className="border-blue-200 focus:border-blue-500"
              />
              {upiId && !validateUPIId(upiId) && (
                <p className="text-red-600 text-sm">Please enter a valid UPI ID</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone-number" className="text-blue-900">Phone Number (Optional)</Label>
              <Input
                id="phone-number"
                type="tel"
                placeholder="9876543210"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                className="border-blue-200 focus:border-blue-500"
                maxLength={10}
              />
            </div>
          </div>

          {/* Connection Methods */}
          <div className="space-y-4">
            <Label className="text-blue-900 font-medium">Choose Connection Method</Label>
            <div className="grid md:grid-cols-3 gap-4">
              {/* App-based Connection */}
              <Card className="border-blue-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-center space-y-3">
                    <Smartphone className="w-12 h-12 mx-auto text-blue-600" />
                    <div>
                      <h4 className="font-medium text-blue-900">App Connection</h4>
                      <p className="text-sm text-blue-700">Connect via UPI app</p>
                    </div>
                    <Button
                      onClick={() => handleUPIConnect('app')}
                      disabled={!selectedApp || !upiId || !validateUPIId(upiId) || isConnecting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isConnecting ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        'Connect App'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* QR Code Connection */}
              <Card className="border-blue-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-center space-y-3">
                    <QrCode className="w-12 h-12 mx-auto text-blue-600" />
                    <div>
                      <h4 className="font-medium text-blue-900">QR Code</h4>
                      <p className="text-sm text-blue-700">Scan QR code</p>
                    </div>
                    <Dialog open={showQR} onOpenChange={setShowQR}>
                      <DialogTrigger asChild>
                        <Button
                          onClick={generateQRCode}
                          disabled={!upiId || !validateUPIId(upiId)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Generate QR
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="border-blue-200">
                        <DialogHeader>
                          <DialogTitle className="text-blue-900">Scan QR Code</DialogTitle>
                          <DialogDescription className="text-blue-700">
                            Scan this QR code with your UPI app to connect
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-64 h-64 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                              <QrCode className="w-32 h-32 mx-auto text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600">{upiId}</p>
                            </div>
                          </div>
                          <Button
                            onClick={() => handleUPIConnect('qr')}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            Confirm Connection
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Direct UPI ID Connection */}
              <Card className="border-blue-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-center space-y-3">
                    <Link2 className="w-12 h-12 mx-auto text-blue-600" />
                    <div>
                      <h4 className="font-medium text-blue-900">Direct UPI</h4>
                      <p className="text-sm text-blue-700">Connect via UPI ID</p>
                    </div>
                    <Button
                      onClick={() => handleUPIConnect('upi-id')}
                      disabled={!upiId || !validateUPIId(upiId) || isConnecting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isConnecting ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        'Connect UPI'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Security Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Secure Connection</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Your UPI credentials are encrypted and securely stored. We only access transaction data with your permission.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}