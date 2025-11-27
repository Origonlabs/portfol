'use client';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from './ui/badge';
import { chat, type ChatInput, type ChatOutput } from '@/ai/flows/chat-flow';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hola, soy el copiloto de Agrufino. ¿En qué puedo ayudarte con tu próximo lanzamiento?',
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);


  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim() === '' || isTyping) return;

    const userMessage: Message = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
        const response: ChatOutput = await chat({ message: inputValue });
        const botResponse: Message = {
            id: Date.now() + 1,
            text: response.message,
            sender: 'bot',
        };
        setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
        console.error("Error getting bot response:", error);
        const errorResponse: Message = {
            id: Date.now() + 1,
            text: 'Algo salió de lo previsto. ¿Podrías intentar de nuevo?',
            sender: 'bot',
        };
        setMessages((prev) => [...prev, errorResponse]);
    } finally {
        setIsTyping(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                onClick={toggleChat}
                className="rounded-full w-16 h-16 shadow-lg bg-primary hover:bg-primary/90 flex items-center justify-center"
                aria-label="Abrir chat"
              >
                <MessageSquare className="w-8 h-8 text-primary-foreground" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed bottom-6 right-6 z-[100] w-full max-w-sm"
          >
            <Card className="shadow-2xl rounded-xl overflow-hidden glass-card">
              <CardHeader className="flex flex-row items-center justify-between p-4 bg-primary/10">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10 border-2 border-primary/50">
                      <AvatarFallback className="bg-primary/20"><Bot className="h-6 w-6 text-primary"/></AvatarFallback>
                    </Avatar>
                    <Badge className="absolute bottom-0 right-0 h-3 w-3 p-0 bg-green-500 border-2 border-background"></Badge>
                  </div>
                  <div >
                    <CardTitle className="text-lg font-bold text-foreground">
                      Agrufino Copilot
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">En línea</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={toggleChat} aria-label="Cerrar chat">
                  <X className="w-5 h-5" />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-96 overflow-y-auto p-4 flex flex-col gap-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        'flex items-end gap-2',
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {message.sender === 'bot' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback><Bot className="h-5 w-5 text-primary"/></AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-[80%] p-3 rounded-2xl text-sm shadow-md',
                          message.sender === 'bot'
                            ? 'bg-secondary text-secondary-foreground rounded-bl-none'
                            : 'bg-primary text-primary-foreground rounded-br-none'
                        )}
                      >
                        {message.text}
                      </div>
                       {message.sender === 'user' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      )}
                    </motion.div>
                  ))}
                   {isTyping && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-end gap-2 justify-start">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback><Bot className="h-5 w-5 text-primary"/></AvatarFallback>
                        </Avatar>
                      <div className="bg-secondary text-secondary-foreground p-3 rounded-2xl rounded-bl-none text-sm shadow-md">
                        <div className="flex items-center gap-1">
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                <div className="border-t p-4 bg-background/50">
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Pregunta algo sobre el proyecto..."
                      className="flex-grow bg-background"
                      autoComplete="off"
                      disabled={isTyping}
                    />
                    <Button type="submit" size="icon" aria-label="Enviar mensaje" disabled={isTyping || !inputValue.trim()}>
                      <Send className="w-5 h-5" />
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
