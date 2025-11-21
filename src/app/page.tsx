'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Wallet, TrendingUp, Calendar, DollarSign, BarChart3 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { user, login, register } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push('/dashboard')
    }
  }, [user, router])

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const success = await login(email, password)
    if (!success) {
      setError('Invalid email or password')
    }
    setIsLoading(false)
  }

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const success = await register(name, email, password)
    if (!success) {
      setError('Registration failed. Please try again.')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-2xl">
              <Wallet className="w-8 h-8 text-amber-400" />
            </div>
            <h1 className="text-4xl font-bold text-blue-900">Smart Expense Tracker</h1>
          </div>
          <p className="text-blue-700 text-lg">Manage your finances with intelligent insights</p>
        </header>

        {/* 3D Type Models Section */}
      <div className="relative mb-16 h-80 flex items-center justify-center overflow-hidden">
        {/* 3D Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" 
               style={{
                 backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(59, 130, 246, 0.1) 35px, rgba(59, 130, 246, 0.1) 70px)`,
                 transform: 'perspective(1000px) rotateX(60deg) translateZ(-100px)',
                 transformStyle: 'preserve-3d'
               }}>
          </div>
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-4">
          {/* Floating 3D Text */}
          <div className="relative z-10 text-center mb-8">
            <div className="inline-block transform-gpu transition-all duration-700 hover:scale-110">
              <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-amber-500"
                  style={{
                    textShadow: '0 10px 40px rgba(59, 130, 246, 0.3)',
                    transformStyle: 'preserve-3d',
                    transform: 'perspective(1000px) rotateX(15deg)',
                    animation: 'float3d 8s ease-in-out infinite'
                  }}>
                TRACK
              </h1>
            </div>
            <div className="inline-block ml-4 transform-gpu transition-all duration-700 hover:scale-110">
              <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-blue-600"
                  style={{
                    textShadow: '0 10px 40px rgba(245, 158, 11, 0.3)',
                    transformStyle: 'preserve-3d',
                    transform: 'perspective(1000px) rotateX(-15deg)',
                    animation: 'float3d 8s ease-in-out infinite 2s'
                  }}>
                EXPENSES
              </h1>
            </div>
          </div>

          {/* 3D Floating Elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* 3D Dollar Sign */}
            <div className="absolute left-10 top-10" 
                 style={{
                   animation: 'float3d 6s ease-in-out infinite',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(45deg)'
                 }}>
              <div className="text-6xl md:text-8xl font-bold text-blue-600 opacity-20"
                   style={{
                     textShadow: '0 20px 60px rgba(59, 130, 246, 0.4)',
                     transform: 'translateZ(50px)'
                   }}>
                $
              </div>
            </div>

            {/* 3D Chart Icon */}
            <div className="absolute right-10 top-20"
                 style={{
                   animation: 'float3d 8s ease-in-out infinite 2s',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(-45deg)'
                 }}>
              <div className="w-20 h-20 md:w-32 md:h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl opacity-20 flex items-center justify-center shadow-2xl"
                   style={{
                     transform: 'translateZ(30px) rotateX(20deg)',
                     boxShadow: '0 25px 80px rgba(245, 158, 11, 0.3)'
                   }}>
                <BarChart3 className="w-12 h-12 md:w-16 md:h-16 text-white" />
              </div>
            </div>

            {/* 3D Wallet */}
            <div className="absolute left-20 bottom-10"
                 style={{
                   animation: 'float3d 7s ease-in-out infinite 1s',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(30deg)'
                 }}>
              <div className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl opacity-20 flex items-center justify-center shadow-2xl"
                   style={{
                     transform: 'translateZ(40px) rotateX(-20deg)',
                     boxShadow: '0 25px 80px rgba(59, 130, 246, 0.3)'
                   }}>
                <Wallet className="w-10 h-10 md:w-14 md:h-14 text-white" />
              </div>
            </div>

            {/* 3D Trending Up */}
            <div className="absolute right-20 bottom-20"
                 style={{
                   animation: 'float3d 9s ease-in-out infinite 3s',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(-30deg)'
                 }}>
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl opacity-20 flex items-center justify-center shadow-2xl"
                   style={{
                     transform: 'translateZ(35px) rotateX(15deg)',
                     boxShadow: '0 25px 80px rgba(34, 197, 94, 0.3)'
                   }}>
                <TrendingUp className="w-8 h-8 md:w-12 md:h-12 text-white" />
              </div>
            </div>

            {/* Additional 3D Elements */}
            <div className="absolute left-1/3 top-1/4"
                 style={{
                   animation: 'float3d 10s ease-in-out infinite 4s',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(60deg)'
                 }}>
              <div className="text-4xl md:text-6xl font-bold text-amber-500 opacity-15"
                   style={{
                     textShadow: '0 15px 45px rgba(245, 158, 11, 0.3)',
                     transform: 'translateZ(25px) rotateZ(15deg)'
                   }}>
                ₹
              </div>
            </div>

            <div className="absolute right-1/3 bottom-1/4"
                 style={{
                   animation: 'float3d 11s ease-in-out infinite 5s',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateY(-60deg)'
                 }}>
              <div className="text-4xl md:text-6xl font-bold text-blue-500 opacity-15"
                   style={{
                     textShadow: '0 15px 45px rgba(59, 130, 246, 0.3)',
                     transform: 'translateZ(25px) rotateZ(-15deg)'
                   }}>
                €
              </div>
            </div>
          </div>

          {/* 3D Rotating Background Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-9xl md:text-9xl font-black text-blue-100 opacity-5"
                 style={{
                   animation: 'rotate3d 30s linear infinite',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateX(60deg) rotateZ(45deg)',
                   transformOrigin: 'center'
                 }}>
              FINANCE
            </div>
          </div>

          {/* 3D Secondary Rotating Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-8xl md:text-8xl font-black text-amber-100 opacity-5"
                 style={{
                   animation: 'rotate3d 25s linear infinite reverse',
                   transformStyle: 'preserve-3d',
                   transform: 'perspective(1000px) rotateX(45deg) rotateZ(-45deg)',
                   transformOrigin: 'center'
                 }}>
              BUDGET
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <Card className="border-blue-200 bg-white/80 backdrop-blur transform-gpu transition-all duration-500 hover:scale-105 hover:rotate-3 hover:shadow-2xl animate-slide-in-3d"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(1000px) rotateX(5deg)'
                }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg transform-gpu transition-all duration-300 hover:scale-110 hover:rotate-12"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'translateZ(20px)'
                   }}>
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-2 text-3d-hover">Track Expenses</h3>
              <p className="text-blue-700 text-sm">Record and categorize your daily spending</p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-white/80 backdrop-blur transform-gpu transition-all duration-500 hover:scale-105 hover:-rotate-3 hover:shadow-2xl animate-slide-in-3d"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(1000px) rotateX(5deg)',
                  animationDelay: '0.2s'
                }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center shadow-lg transform-gpu transition-all duration-300 hover:scale-110 hover:-rotate-12"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'translateZ(20px)'
                   }}>
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-2 text-3d-hover">Analyze Trends</h3>
              <p className="text-blue-700 text-sm">Visualize your spending patterns</p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-white/80 backdrop-blur transform-gpu transition-all duration-500 hover:scale-105 hover:rotate-3 hover:shadow-2xl animate-slide-in-3d"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(1000px) rotateX(5deg)',
                  animationDelay: '0.4s'
                }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg transform-gpu transition-all duration-300 hover:scale-110 hover:rotate-12"
                   style={{
                     transformStyle: 'preserve-3d',
                     transform: 'translateZ(20px)'
                   }}>
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-2 text-3d-hover">Monthly Reports</h3>
              <p className="text-blue-700 text-sm">Get detailed financial insights</p>
            </CardContent>
          </Card>
        </div>

        {/* Auth Section */}
        <div className="max-w-md mx-auto">
          <Card className="border-blue-200 bg-white/90 backdrop-blur shadow-xl transform-gpu transition-all duration-700 hover:scale-102 hover:shadow-2xl animate-pulse-3d"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(1000px) rotateX(2deg)'
                }}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-blue-900 text-3d-hover">Welcome Back</CardTitle>
              <CardDescription className="text-blue-700">
                Sign in to manage your expenses
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Login</TabsTrigger>
                  <TabsTrigger value="signup" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Sign Up</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-blue-900">Email</Label>
                      <Input 
                        id="email" 
                        name="email"
                        type="email" 
                        placeholder="Enter your email"
                        className="border-blue-200 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-blue-900">Password</Label>
                      <Input 
                        id="password" 
                        name="password"
                        type="password" 
                        placeholder="Enter your password"
                        className="border-blue-200 focus:border-blue-500"
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing in...' : 'Sign In'}
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="signup">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name" className="text-blue-900">Name</Label>
                      <Input 
                        id="signup-name" 
                        name="name"
                        type="text" 
                        placeholder="Enter your name"
                        className="border-blue-200 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-blue-900">Email</Label>
                      <Input 
                        id="signup-email" 
                        name="email"
                        type="email" 
                        placeholder="Enter your email"
                        className="border-blue-200 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-blue-900">Password</Label>
                      <Input 
                        id="signup-password" 
                        name="password"
                        type="password" 
                        placeholder="Create a password"
                        className="border-blue-200 focus:border-blue-500"
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Creating account...' : 'Create Account'}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">Real-time Updates</Badge>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">Smart Analytics</Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">Secure Storage</Badge>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">Mobile Friendly</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}