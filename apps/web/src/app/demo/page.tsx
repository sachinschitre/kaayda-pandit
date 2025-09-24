'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DemoPage() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [language, setLanguage] = useState('hi')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    try {
      const res = await fetch('http://localhost:3001/api/legal/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: query,
          category: 'General',
          language: language,
        }),
      })
      
      const data = await res.json()
      if (data.success) {
        setResponse(data.data.query.response.answer)
      }
    } catch (error) {
      setResponse('Sorry, there was an error processing your query. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">क</span>
              </div>
              <h1 className="text-2xl font-bold text-white">कायदा पंडित Demo</h1>
            </div>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10"
              onClick={() => window.location.href = '/'}
            >
              ← Back to Home
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Try कायदा पंडित
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Ask any legal question in Hindi or English and get instant AI-powered answers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Query Form */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Ask Your Legal Question</CardTitle>
                <CardDescription className="text-white/70">
                  Choose your language and ask any legal question
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Language
                    </label>
                    <div className="flex space-x-2">
                      <Button
                        type="button"
                        variant={language === 'hi' ? 'default' : 'outline'}
                        onClick={() => setLanguage('hi')}
                        className={language === 'hi' ? 'bg-purple-500 text-white' : 'border-white/30 text-white hover:bg-white/10'}
                      >
                        हिंदी
                      </Button>
                      <Button
                        type="button"
                        variant={language === 'en' ? 'default' : 'outline'}
                        onClick={() => setLanguage('en')}
                        className={language === 'en' ? 'bg-purple-500 text-white' : 'border-white/30 text-white hover:bg-white/10'}
                      >
                        English
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Your Question
                    </label>
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={language === 'hi' ? 'अपना कानूनी प्रश्न यहाँ लिखें...' : 'Type your legal question here...'}
                      className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                      rows={4}
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
                  >
                    {loading ? 'Processing...' : 'Ask Question'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Response */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">AI Response</CardTitle>
                <CardDescription className="text-white/70">
                  Get instant answers powered by AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="min-h-[200px] p-4 rounded-lg bg-white/5 border border-white/10">
                  {loading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                      <span className="ml-3 text-white/70">AI is thinking...</span>
                    </div>
                  ) : response ? (
                    <p className="text-white/90 leading-relaxed">{response}</p>
                  ) : (
                    <p className="text-white/50 text-center">
                      {language === 'hi' 
                        ? 'अपना प्रश्न पूछें और AI से तुरंत उत्तर प्राप्त करें' 
                        : 'Ask your question to get an instant AI response'
                      }
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sample Questions */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Sample Questions
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    onClick={() => setQuery('What is the process for filing a divorce in India?')}>
                <CardContent className="p-4">
                  <p className="text-white/80">What is the process for filing a divorce in India?</p>
                </CardContent>
              </Card>
              <Card className="bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    onClick={() => setQuery('भारत में संपत्ति का पंजीकरण कैसे करें?')}>
                <CardContent className="p-4">
                  <p className="text-white/80">भारत में संपत्ति का पंजीकरण कैसे करें?</p>
                </CardContent>
              </Card>
              <Card className="bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    onClick={() => setQuery('What are the rights of employees in India?')}>
                <CardContent className="p-4">
                  <p className="text-white/80">What are the rights of employees in India?</p>
                </CardContent>
              </Card>
              <Card className="bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    onClick={() => setQuery('कर्मचारियों के अधिकार क्या हैं?')}>
                <CardContent className="p-4">
                  <p className="text-white/80">कर्मचारियों के अधिकार क्या हैं?</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
