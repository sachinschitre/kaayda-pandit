"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Message {
  id: string;
  content: string;
  contentHi?: string;
  type: 'user' | 'assistant';
  language: 'en' | 'hi';
  audioUrl?: string;
  timestamp: Date;
}

interface ChatProps {
  initialMessages?: Message[];
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m कायदा पंडित, your AI legal assistant. How can I help you today?',
      contentHi: 'नमस्ते! मैं कायदा पंडित हूँ, आपका AI कानूनी सहायक। आज मैं आपकी कैसे मदद कर सकता हूँ?',
      type: 'assistant',
      language: 'en',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Check authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login';
      return;
    }
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem('language') as 'en' | 'hi' | null;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login';
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      type: 'user',
      language,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Call the actual API
      const response = await fetch('http://localhost:3001/api/chat/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          message: inputMessage,
          language: language
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: data.data.message,
          contentHi: data.data.message, // For now, same content
          type: 'assistant',
          language,
          timestamp: new Date()
        };

        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error(data.message || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: language === 'en' 
          ? 'Sorry, I encountered an error. Please try again.' 
          : 'क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया फिर से कोशिश करें।',
        type: 'assistant',
        language,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceRecord = async () => {
    if (isRecording) {
      // Stop recording
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
    } else {
      // Start recording
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        
        mediaRecorder.start();
        setIsRecording(true);

        mediaRecorder.onstop = () => {
          // In real implementation, send audio to speech-to-text API
          const mockTranscription = "This is a mock transcription of your voice input.";
          setInputMessage(mockTranscription);
          stream.getTracks().forEach(track => track.stop());
        };
      } catch (error) {
        console.error('Error accessing microphone:', error);
      }
    }
  };

  const handlePlayAudio = async (message: Message) => {
    if (!message.audioUrl) {
      // Generate TTS audio using API
      setIsPlaying(true);
      try {
        const response = await fetch('http://localhost:3001/api/chat/tts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: language === 'en' ? message.content : (message.contentHi || message.content),
            language: language
          }),
        });

        const data = await response.json();
        if (data.success && audioRef.current) {
          // For now, just simulate audio playback since we're using mock URLs
          await new Promise(resolve => setTimeout(resolve, 2000));
          console.log('TTS Audio URL:', data.data.audioUrl);
        }
      } catch (error) {
        console.error('Error generating TTS:', error);
      } finally {
        setIsPlaying(false);
      }
    } else {
      // Play existing audio
      if (audioRef.current) {
        audioRef.current.src = message.audioUrl;
        audioRef.current.play();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">क</span>
              </div>
              <h1 className="text-2xl font-bold text-white">
                कायदा पंडित Chat
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <Button
                  onClick={() => setLanguage('en')}
                  variant={language === 'en' ? 'default' : 'outline'}
                  size="sm"
                  className={language === 'en' ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white" : "border-white/30 text-white hover:bg-white/10"}
                >
                  English
                </Button>
                <Button
                  onClick={() => setLanguage('hi')}
                  variant={language === 'hi' ? 'default' : 'outline'}
                  size="sm"
                  className={language === 'hi' ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white" : "border-white/30 text-white hover:bg-white/10"}
                >
                  हिंदी
                </Button>
              </div>
              <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => window.location.href = '/'}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 h-[600px] flex flex-col">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-white text-xl">
              {language === 'en' ? 'Legal Assistant Chat' : 'कानूनी सहायक चैट'}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                        : 'bg-white/10 text-white border border-white/20'
                    }`}
                  >
                    <p className="mb-2">
                      {language === 'en' ? message.content : (message.contentHi || message.content)}
                    </p>
                    
                    {message.type === 'assistant' && (
                      <div className="flex items-center space-x-2 mt-3">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-white/70 hover:text-white hover:bg-white/10"
                          onClick={() => handlePlayAudio(message)}
                          disabled={isPlaying}
                        >
                          {isPlaying ? '🔊' : '🔊'} Play
                        </Button>
                        <span className="text-xs text-white/50">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    )}
                    
                    {message.type === 'user' && (
                      <span className="text-xs text-white/70">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 text-white border border-white/20 p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>{language === 'en' ? 'Thinking...' : 'सोच रहा हूँ...'}</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Disclaimer */}
            <div className="border-t border-white/10 p-4 bg-yellow-500/10">
              <p className="text-yellow-300 text-sm text-center">
                <strong>{language === 'en' ? 'Legal Disclaimer:' : 'कानूनी अस्वीकरण:'}</strong>{' '}
                {language === 'en' 
                  ? 'This is not professional legal advice. Please consult a lawyer for specific cases.'
                  : 'यह व्यावसायिक कानूनी सलाह नहीं है। विशिष्ट मामलों के लिए कृपया एक वकील से सलाह लें।'
                }
              </p>
            </div>

            {/* Input Area */}
            <div className="border-t border-white/10 p-4">
              <div className="flex space-x-2">
                <Textarea
                  placeholder={language === 'en' ? "Type your legal question here..." : "अपना कानूनी प्रश्न यहाँ टाइप करें..."}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 bg-white/5 border-white/20 text-white placeholder:text-white/50 resize-none"
                  rows={2}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <div className="flex flex-col space-y-2">
                  <Button
                    onClick={handleVoiceRecord}
                    className={`h-10 w-10 p-0 ${
                      isRecording 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600'
                    }`}
                  >
                    {isRecording ? '⏹️' : '🎤'}
                  </Button>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className="h-10 w-10 p-0 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600"
                  >
                    ➤
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Audio element for playback */}
      <audio ref={audioRef} />
    </div>
  );
}
