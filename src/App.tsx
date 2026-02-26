import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter,
  Plus,
  Minus,
  Trash2,
  Edit,
  LogOut,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Mail,
  User,
  History
} from 'lucide-react';
import { MenuItem, OrderItem, Order, Customer } from './types';

// --- Components ---

const Navbar = ({ 
  cartCount, 
  onOpenCart, 
  onOpenAdmin, 
  customer, 
  onOpenAuth,
  onOpenDashboard
}: { 
  cartCount: number, 
  onOpenCart: () => void, 
  onOpenAdmin: () => void,
  customer: Customer | null,
  onOpenAuth: () => void,
  onOpenDashboard: () => void
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-coffee-600 rounded-full flex items-center justify-center text-white">
            <Coffee size={24} />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight">Brew & Bean</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#home" className="hover:text-coffee-600 transition-colors">Home</a>
          <a href="#menu" className="hover:text-coffee-600 transition-colors">Menu</a>
          <a href="#contact" className="hover:text-coffee-600 transition-colors">Contact</a>
          <button onClick={onOpenAdmin} className="text-coffee-400 hover:text-coffee-600 transition-colors text-sm uppercase tracking-widest">Admin</button>
        </div>

        <div className="flex items-center gap-4">
          {customer ? (
            <button 
              onClick={onOpenDashboard}
              className="flex items-center gap-2 px-4 py-2 bg-coffee-100 text-coffee-900 rounded-full font-medium hover:bg-coffee-200 transition-colors"
            >
              <User size={18} />
              <span className="hidden sm:inline">{customer.name}</span>
            </button>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="px-4 py-2 border border-coffee-200 rounded-full font-medium hover:bg-coffee-50 transition-colors"
            >
              Login
            </button>
          )}

          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-coffee-100 rounded-full transition-colors"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-coffee-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070" 
        alt="Coffee background" 
        className="w-full h-full object-cover brightness-50"
      />
    </div>
    <div className="relative z-10 text-center text-white px-6 max-w-4xl">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-block text-coffee-200 uppercase tracking-[0.3em] text-sm font-semibold mb-4"
      >
        Est. 2024 • Artisanal Roastery
      </motion.span>
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-6xl md:text-8xl font-serif mb-8 leading-tight"
      >
        Crafting Moments, <br />One Bean at a Time.
      </motion.h1>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex flex-col md:flex-row gap-4 justify-center"
      >
        <a href="#menu" className="bg-coffee-600 hover:bg-coffee-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
          Explore Menu
        </a>
        <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-semibold transition-all">
          Visit Us
        </a>
      </motion.div>
    </div>
  </section>
);

const MenuSection = ({ items, onAddToCart }: { items: MenuItem[], onAddToCart: (item: MenuItem) => void }) => (
  <section id="menu" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Curated Menu</h2>
        <p className="text-coffee-600 max-w-2xl mx-auto">From ethically sourced beans to house-made pastries, every item is prepared with meticulous care.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item) => (
          <motion.div 
            key={item.id}
            whileHover={{ y: -10 }}
            className="group bg-coffee-50 rounded-3xl overflow-hidden border border-coffee-100 transition-all"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={item.image_url} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => onAddToCart(item)}
                className="absolute bottom-4 right-4 bg-white text-coffee-950 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-serif font-bold">{item.name}</h3>
                <span className="text-coffee-600 font-semibold">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-coffee-500 text-sm line-clamp-2">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-24 bg-coffee-950 text-white">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div>
        <h2 className="text-4xl md:text-5xl font-serif mb-8">Visit Our Sanctuary</h2>
        <p className="text-coffee-300 mb-12 text-lg">Whether you're looking for a quiet corner to work or a vibrant space to catch up with friends, our doors are open.</p>
        
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-coffee-300">
              <MapPin size={24} />
            </div>
            <div>
              <p className="font-semibold">Location</p>
              <p className="text-coffee-400">123 Espresso Lane, Roast City, RC 4567</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-coffee-300">
              <Clock size={24} />
            </div>
            <div>
              <p className="font-semibold">Hours</p>
              <p className="text-coffee-400">Mon - Fri: 7am - 8pm | Sat - Sun: 8am - 9pm</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-coffee-300">
              <Phone size={24} />
            </div>
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-coffee-400">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
        <h3 className="text-2xl font-serif mb-6">Send us a Message</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Name" className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400 transition-colors" />
            <input type="email" placeholder="Email" className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400 transition-colors" />
          </div>
          <input type="text" placeholder="Subject" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400 transition-colors" />
          <textarea placeholder="Message" rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400 transition-colors resize-none"></textarea>
          <button className="w-full bg-coffee-600 hover:bg-coffee-700 text-white font-semibold py-4 rounded-xl transition-all">Send Message</button>
        </form>
      </div>
    </div>
  </section>
);

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemove,
  onPlaceOrder
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  cart: OrderItem[],
  onUpdateQuantity: (id: number, delta: number) => void,
  onRemove: (id: number) => void,
  onPlaceOrder: (name: string, email: string) => void
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-bottom flex justify-between items-center">
              <h2 className="text-2xl font-serif font-bold">Your Order</h2>
              <button onClick={onClose} className="p-2 hover:bg-coffee-100 rounded-full"><X size={24} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag size={48} className="mx-auto text-coffee-200 mb-4" />
                  <p className="text-coffee-500">Your cart is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-coffee-500 text-sm">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-coffee-200 rounded-lg">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:bg-coffee-50"><Minus size={16} /></button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:bg-coffee-50"><Plus size={16} /></button>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 bg-coffee-50 border-t border-coffee-100">
                {!isCheckingOut ? (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-coffee-600 font-medium">Total Amount</span>
                      <span className="text-2xl font-serif font-bold">${total.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => setIsCheckingOut(true)}
                      className="w-full bg-coffee-600 hover:bg-coffee-700 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Checkout <ChevronRight size={20} />
                    </button>
                  </>
                ) : (
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl mb-2">Checkout Details</h3>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400"
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400"
                    />
                    <div className="flex gap-2 pt-2">
                      <button 
                        onClick={() => setIsCheckingOut(false)}
                        className="flex-1 border border-coffee-300 text-coffee-600 font-semibold py-3 rounded-xl hover:bg-white"
                      >
                        Back
                      </button>
                      <button 
                        onClick={() => {
                          onPlaceOrder(name, email);
                          setIsCheckingOut(false);
                          setName('');
                          setEmail('');
                        }}
                        disabled={!name || !email}
                        className="flex-[2] bg-coffee-600 hover:bg-coffee-700 text-white font-semibold py-3 rounded-xl disabled:opacity-50"
                      >
                        Place Order • ${total.toFixed(2)}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const AuthModal = ({ 
  isOpen, 
  onClose, 
  onLogin, 
  onRegister 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  onLogin: (email: string, pass: string) => Promise<void>,
  onRegister: (name: string, email: string, pass: string) => Promise<void>
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-coffee-100 relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-coffee-50 rounded-full"><X size={20} /></button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-coffee-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
            <User size={32} />
          </div>
          <h2 className="text-3xl font-serif font-bold">{isLogin ? 'Welcome Back' : 'Join the Club'}</h2>
          <p className="text-coffee-500">{isLogin ? 'Sign in to your account' : 'Create an account to track your orders'}</p>
        </div>

        <form onSubmit={async (e) => {
          e.preventDefault();
          if (isLogin) await onLogin(email, password);
          else await onRegister(name, email, password);
        }} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400" 
              required
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400" 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400" 
            required
          />
          <button className="w-full bg-coffee-950 text-white font-semibold py-4 rounded-xl hover:bg-black transition-all">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-coffee-600 font-medium hover:underline"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const CustomerDashboard = ({ 
  isOpen, 
  onClose, 
  customer, 
  orders, 
  onLogout 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  customer: Customer | null,
  orders: Order[],
  onLogout: () => void
}) => {
  if (!isOpen || !customer) return null;

  return (
    <div className="fixed inset-0 bg-coffee-50 z-[100] overflow-y-auto">
      <div className="min-h-screen flex flex-col">
        <header className="bg-white border-b border-coffee-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-coffee-600 rounded-full flex items-center justify-center text-white">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold">{customer.name}</h2>
              <p className="text-xs text-coffee-500">{customer.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onLogout} className="flex items-center gap-2 text-coffee-400 hover:text-coffee-600 font-medium">
              <LogOut size={18} /> Logout
            </button>
            <button onClick={onClose} className="p-2 hover:bg-coffee-100 rounded-full"><X size={24} /></button>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-4xl mx-auto w-full">
          <div className="mb-8 flex items-center gap-3">
            <History className="text-coffee-600" />
            <h3 className="text-2xl font-serif font-bold">Order History</h3>
          </div>

          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-3xl border border-coffee-100">
                <ShoppingBag size={48} className="mx-auto text-coffee-200 mb-4" />
                <p className="text-coffee-500">You haven't placed any orders yet.</p>
                <button onClick={onClose} className="mt-4 text-coffee-600 font-bold hover:underline">Start Shopping</button>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white p-6 rounded-3xl border border-coffee-100 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs text-coffee-400 mb-1">Order #{order.id}</p>
                      <p className="text-sm font-medium text-coffee-600">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">
                      {order.status}
                    </span>
                  </div>
                  <div className="border-t border-coffee-50 pt-4">
                    <ul className="space-y-2">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="text-coffee-600">${(item.price * item.quantity).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between mt-4 pt-4 border-t border-coffee-50 font-bold">
                      <span>Total</span>
                      <span className="text-xl font-serif">${order.total_price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const AdminDashboard = ({ 
  isOpen, 
  onClose, 
  menuItems, 
  orders,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem
}: { 
  isOpen: boolean, 
  onClose: () => void,
  menuItems: MenuItem[],
  orders: Order[],
  onAddMenuItem: (item: Partial<MenuItem>) => void,
  onUpdateMenuItem: (id: number, item: Partial<MenuItem>) => void,
  onDeleteMenuItem: (id: number) => void
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'menu' | 'orders'>('menu');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [newItem, setNewItem] = useState({ name: '', description: '', price: 0, image_url: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (res.ok) {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-coffee-50 z-[100] overflow-y-auto">
      {!isLoggedIn ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-coffee-100"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-coffee-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                <Coffee size={32} />
              </div>
              <h2 className="text-3xl font-serif font-bold">Admin Access</h2>
              <p className="text-coffee-500">Please enter your credentials</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="text" 
                placeholder="Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400" 
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 focus:outline-none focus:border-coffee-400" 
              />
              <button className="w-full bg-coffee-950 text-white font-semibold py-4 rounded-xl hover:bg-black transition-all">Login</button>
              <button type="button" onClick={onClose} className="w-full text-coffee-400 text-sm hover:text-coffee-600 transition-colors">Cancel</button>
            </form>
          </motion.div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col">
          <header className="bg-white border-b border-coffee-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-8">
              <h2 className="text-2xl font-serif font-bold">Dashboard</h2>
              <div className="flex gap-4">
                <button 
                  onClick={() => setActiveTab('menu')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'menu' ? 'bg-coffee-100 text-coffee-900' : 'text-coffee-400 hover:bg-coffee-50'}`}
                >
                  Menu Items
                </button>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'orders' ? 'bg-coffee-100 text-coffee-900' : 'text-coffee-400 hover:bg-coffee-50'}`}
                >
                  Orders
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-2 text-coffee-400 hover:text-coffee-600 font-medium">
                <LogOut size={18} /> Logout
              </button>
              <button onClick={onClose} className="p-2 hover:bg-coffee-100 rounded-full"><X size={24} /></button>
            </div>
          </header>
          
          <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
            {activeTab === 'menu' ? (
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-3xl border border-coffee-100 shadow-sm">
                  <h3 className="text-xl font-serif font-bold mb-6">{editingItem ? 'Edit Item' : 'Add New Menu Item'}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <input 
                      type="text" 
                      placeholder="Item Name" 
                      value={editingItem ? editingItem.name : newItem.name}
                      onChange={(e) => editingItem ? setEditingItem({...editingItem, name: e.target.value}) : setNewItem({...newItem, name: e.target.value})}
                      className="bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3" 
                    />
                    <input 
                      type="number" 
                      placeholder="Price" 
                      value={editingItem ? editingItem.price : newItem.price || ''}
                      onChange={(e) => editingItem ? setEditingItem({...editingItem, price: parseFloat(e.target.value)}) : setNewItem({...newItem, price: parseFloat(e.target.value)})}
                      className="bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3" 
                    />
                    <input 
                      type="text" 
                      placeholder="Image URL" 
                      value={editingItem ? editingItem.image_url : newItem.image_url}
                      onChange={(e) => editingItem ? setEditingItem({...editingItem, image_url: e.target.value}) : setNewItem({...newItem, image_url: e.target.value})}
                      className="bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3" 
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          if (editingItem) {
                            onUpdateMenuItem(editingItem.id, editingItem);
                            setEditingItem(null);
                          } else {
                            onAddMenuItem(newItem);
                            setNewItem({ name: '', description: '', price: 0, image_url: '' });
                          }
                        }}
                        className="flex-1 bg-coffee-600 text-white font-semibold rounded-xl hover:bg-coffee-700"
                      >
                        {editingItem ? 'Update' : 'Add Item'}
                      </button>
                      {editingItem && (
                        <button onClick={() => setEditingItem(null)} className="px-4 border border-coffee-200 rounded-xl hover:bg-coffee-50">Cancel</button>
                      )}
                    </div>
                  </div>
                  <textarea 
                    placeholder="Description" 
                    value={editingItem ? editingItem.description : newItem.description}
                    onChange={(e) => editingItem ? setEditingItem({...editingItem, description: e.target.value}) : setNewItem({...newItem, description: e.target.value})}
                    className="w-full bg-coffee-50 border border-coffee-200 rounded-xl px-4 py-3 mt-4 h-24 resize-none"
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {menuItems.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-3xl border border-coffee-100 flex gap-4 items-center shadow-sm">
                      <img src={item.image_url} alt={item.name} className="w-20 h-20 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h4 className="font-bold">{item.name}</h4>
                        <p className="text-coffee-500 text-sm">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={() => setEditingItem(item)} className="p-2 text-coffee-400 hover:text-coffee-600 hover:bg-coffee-50 rounded-lg"><Edit size={18} /></button>
                        <button onClick={() => onDeleteMenuItem(item.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.length === 0 ? (
                  <div className="text-center py-24 bg-white rounded-3xl border border-coffee-100">
                    <ShoppingBag size={48} className="mx-auto text-coffee-200 mb-4" />
                    <p className="text-coffee-500">No orders placed yet.</p>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-3xl border border-coffee-100 shadow-sm">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-bold">{order.customer_name}</h4>
                          <p className="text-coffee-500 text-sm">{order.customer_email}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase mb-2">
                            {order.status}
                          </span>
                          <p className="text-xs text-coffee-400">{new Date(order.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="border-t border-coffee-50 pt-4">
                        <ul className="space-y-2">
                          {order.items.map((item, idx) => (
                            <li key={idx} className="flex justify-between text-sm">
                              <span>{item.quantity}x {item.name}</span>
                              <span className="text-coffee-600">${(item.price * item.quantity).toFixed(2)}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex justify-between mt-4 pt-4 border-t border-coffee-50 font-bold">
                          <span>Total</span>
                          <span className="text-xl font-serif">${order.total_price.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const savedCustomer = localStorage.getItem('customer');
    if (savedCustomer) {
      const customer = JSON.parse(savedCustomer);
      setCurrentCustomer(customer);
      fetchCustomerOrders(customer.id);
    }
  }, []);

  const fetchData = async () => {
    try {
      const [menuRes, ordersRes] = await Promise.all([
        fetch('/api/menu'),
        fetch('/api/orders')
      ]);
      const menuData = await menuRes.json();
      const ordersData = await ordersRes.json();
      setMenuItems(menuData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCustomerOrders = async (customerId: number) => {
    try {
      const res = await fetch(`/api/orders/customer/${customerId}`);
      const data = await res.json();
      setCustomerOrders(data);
    } catch (error) {
      console.error('Error fetching customer orders:', error);
    }
  };

  const handleCustomerLogin = async (email: string, pass: string) => {
    const res = await fetch('/api/customer-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    if (res.ok) {
      const customer = await res.json();
      setCurrentCustomer(customer);
      localStorage.setItem('customer', JSON.stringify(customer));
      fetchCustomerOrders(customer.id);
      setIsAuthOpen(false);
    } else {
      alert('Invalid email or password');
    }
  };

  const handleCustomerRegister = async (name: string, email: string, pass: string) => {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password: pass })
    });
    if (res.ok) {
      const customer = await res.json();
      setCurrentCustomer(customer);
      localStorage.setItem('customer', JSON.stringify(customer));
      setCustomerOrders([]);
      setIsAuthOpen(false);
    } else {
      const data = await res.json();
      alert(data.error || 'Registration failed');
    }
  };

  const handleCustomerLogout = () => {
    setCurrentCustomer(null);
    setCustomerOrders([]);
    localStorage.removeItem('customer');
    setIsDashboardOpen(false);
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const placeOrder = async (name: string, email: string) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: currentCustomer?.id,
        customer_name: name,
        customer_email: email,
        items: cart,
        total_price: total
      })
    });
    if (res.ok) {
      setCart([]);
      setIsCartOpen(false);
      fetchData();
      if (currentCustomer) fetchCustomerOrders(currentCustomer.id);
      alert('Order placed successfully! We will notify you when it is ready.');
    }
  };

  const addMenuItem = async (item: Partial<MenuItem>) => {
    const res = await fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    if (res.ok) fetchData();
  };

  const updateMenuItem = async (id: number, item: Partial<MenuItem>) => {
    const res = await fetch(`/api/menu/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    if (res.ok) fetchData();
  };

  const deleteMenuItem = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const res = await fetch(`/api/menu/${id}`, { method: 'DELETE' });
    if (res.ok) fetchData();
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-coffee-50">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-coffee-600"
        >
          <Coffee size={48} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAdmin={() => setIsAdminOpen(true)}
        customer={currentCustomer}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />
      
      <main>
        <Hero />
        
        <section className="py-24 bg-coffee-100">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-coffee-600 mx-auto shadow-sm">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Ethically Sourced</h3>
              <p className="text-coffee-500">We partner directly with farmers to ensure fair wages and sustainable practices.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-coffee-600 mx-auto shadow-sm">
                <Coffee size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Expertly Roasted</h3>
              <p className="text-coffee-500">Small-batch roasting in-house every morning for peak flavor profile.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-coffee-600 mx-auto shadow-sm">
                <ShoppingBag size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Quick Pickup</h3>
              <p className="text-coffee-500">Order online and skip the line. Your coffee will be waiting for you.</p>
            </div>
          </div>
        </section>

        <MenuSection items={menuItems} onAddToCart={addToCart} />
        
        <ContactSection />
      </main>

      <footer className="bg-coffee-950 text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-coffee-600 rounded-full flex items-center justify-center text-white">
              <Coffee size={18} />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">Brew & Bean</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-coffee-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-coffee-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-coffee-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          </div>
          
          <p className="text-coffee-500 text-sm">© 2024 Brew & Bean Coffee House. All rights reserved.</p>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onPlaceOrder={placeOrder}
      />

      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)}
        menuItems={menuItems}
        orders={orders}
        onAddMenuItem={addMenuItem}
        onUpdateMenuItem={updateMenuItem}
        onDeleteMenuItem={deleteMenuItem}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleCustomerLogin}
        onRegister={handleCustomerRegister}
      />

      <CustomerDashboard 
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        customer={currentCustomer}
        orders={customerOrders}
        onLogout={handleCustomerLogout}
      />
    </div>
  );
}
