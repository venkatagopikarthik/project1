
import { useState, useRef, useEffect } from 'react';
import Button from '../../../components/base/Button';

interface ChatBotProps {
  isVisible: boolean;
  onClose: () => void;
}

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  songs?: any[];
}

export default function ChatBot({ isVisible, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm VibeSync AI 🤖 Tell me how you're feeling and I'll recommend the perfect songs for your mood!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const detectMood = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('happy') || lowerText.includes('joy') || lowerText.includes('excited') || lowerText.includes('great') || lowerText.includes('amazing')) {
      return 'happy';
    } else if (lowerText.includes('sad') || lowerText.includes('down') || lowerText.includes('depressed') || lowerText.includes('upset') || lowerText.includes('cry')) {
      return 'sad';
    } else if (lowerText.includes('calm') || lowerText.includes('peaceful') || lowerText.includes('relax') || lowerText.includes('chill') || lowerText.includes('zen')) {
      return 'calm';
    } else if (lowerText.includes('energetic') || lowerText.includes('pumped') || lowerText.includes('workout') || lowerText.includes('dance') || lowerText.includes('party')) {
      return 'energetic';
    }
    
    return 'neutral';
  };

  const getSongRecommendations = (mood: string) => {
    const songDatabase = {
      happy: [
        { id: 1, title: 'Sunshine Day', artist: 'Happy Vibes', cover: 'https://readdy.ai/api/search-image?query=happy%20sunshine%20music%20album%20cover%2C%20bright%20yellow%20colors%2C%20cheerful%20design%2C%20uplifting%20mood&width=150&height=150&seq=40&orientation=squarish' },
        { id: 2, title: 'Good Times', artist: 'Joy Makers', cover: 'https://readdy.ai/api/search-image?query=good%20times%20music%20album%20cover%2C%20colorful%20celebration%2C%20party%20vibes%2C%20happy%20design&width=150&height=150&seq=41&orientation=squarish' }
      ],
      sad: [
        { id: 3, title: 'Healing Rain', artist: 'Comfort Zone', cover: 'https://readdy.ai/api/search-image?query=healing%20rain%20music%20album%20cover%2C%20gentle%20blue%20colors%2C%20peaceful%20rain%2C%20comforting%20design&width=150&height=150&seq=42&orientation=squarish' },
        { id: 4, title: 'Tomorrow Will Come', artist: 'Hope Singers', cover: 'https://readdy.ai/api/search-image?query=hope%20music%20album%20cover%2C%20soft%20light%20colors%2C%20inspiring%20design%2C%20gentle%20comfort&width=150&height=150&seq=43&orientation=squarish' }
      ],
      calm: [
        { id: 5, title: 'Ocean Breeze', artist: 'Zen Masters', cover: 'https://readdy.ai/api/search-image?query=ocean%20breeze%20music%20album%20cover%2C%20calm%20blue%20waters%2C%20peaceful%20waves%2C%20meditation%20design&width=150&height=150&seq=44&orientation=squarish' },
        { id: 6, title: 'Forest Meditation', artist: 'Nature Sounds', cover: 'https://readdy.ai/api/search-image?query=forest%20meditation%20music%20album%20cover%2C%20green%20trees%2C%20peaceful%20nature%2C%20zen%20design&width=150&height=150&seq=45&orientation=squarish' }
      ],
      energetic: [
        { id: 7, title: 'Power Up', artist: 'Energy Boost', cover: 'https://readdy.ai/api/search-image?query=power%20up%20music%20album%20cover%2C%20electric%20energy%2C%20dynamic%20colors%2C%20workout%20motivation&width=150&height=150&seq=46&orientation=squarish' },
        { id: 8, title: 'Dance Revolution', artist: 'Beat Masters', cover: 'https://readdy.ai/api/search-image?query=dance%20revolution%20music%20album%20cover%2C%20vibrant%20neon%20colors%2C%20party%20energy%2C%20electronic%20beats&width=150&height=150&seq=47&orientation=squarish' }
      ],
      neutral: [
        { id: 9, title: 'Everyday Melody', artist: 'Daily Tunes', cover: 'https://readdy.ai/api/search-image?query=everyday%20melody%20music%20album%20cover%2C%20neutral%20colors%2C%20simple%20design%2C%20casual%20listening&width=150&height=150&seq=48&orientation=squarish' },
        { id: 10, title: 'Background Vibes', artist: 'Ambient Collective', cover: 'https://readdy.ai/api/search-image?query=background%20vibes%20music%20album%20cover%2C%20soft%20colors%2C%20ambient%20design%2C%20relaxed%20mood&width=150&height=150&seq=49&orientation=squarish' }
      ]
    };

    return songDatabase[mood as keyof typeof songDatabase] || songDatabase.neutral;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const mood = detectMood(inputText);
      const recommendations = getSongRecommendations(mood);
      
      const moodResponses = {
        happy: "I can sense your happiness! 😊 Here are some uplifting songs to keep those good vibes flowing:",
        sad: "I understand you're feeling down. 💙 These gentle songs might help comfort you:",
        calm: "Perfect for a peaceful moment. 🧘‍♀️ These calming tracks will help you relax:",
        energetic: "I love your energy! ⚡ These high-energy tracks will keep you pumped:",
        neutral: "Here are some great songs for any mood:"
      };

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: moodResponses[mood as keyof typeof moodResponses],
        isUser: false,
        timestamp: new Date(),
        songs: recommendations
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handlePlaySong = (song: any) => {
    console.log('Playing song:', song.title);
    // Create a temporary audio element to play the song
    const audio = new Audio(song.url);
    audio.play().catch(err => console.error('Playback error:', err));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 right-4 w-80 h-96 bg-white border-2 border-black rounded-lg shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-t-lg flex justify-between items-center">
        <h3 className="font-bold">VibeSync AI 🤖</h3>
        <button onClick={onClose} className="text-white hover:text-gray-200">
          <i className="ri-close-line text-xl"></i>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs p-3 rounded-lg ${
              message.isUser 
                ? 'bg-purple-500 text-white' 
                : 'bg-gray-100 text-black'
            }`}>
              <p className="text-sm">{message.text}</p>
              
              {/* Song Recommendations */}
              {message.songs && (
                <div className="mt-3 space-y-2">
                  {message.songs.map((song) => (
                    <div key={song.id} className="flex items-center space-x-2 p-2 bg-white rounded border">
                      <img 
                        src={song.cover} 
                        alt={song.title}
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-black truncate">{song.title}</p>
                        <p className="text-xs text-gray-600 truncate">{song.artist}</p>
                      </div>
                      <button 
                        onClick={() => handlePlaySong(song)}
                        className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white"
                      >
                        <i className="ri-play-fill text-xs"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-black p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Tell me how you're feeling..."
            className="flex-1 p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
          />
          <button 
            onClick={handleSendMessage}
            className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center text-white"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
