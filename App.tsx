import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  ChangeEvent,
  FormEvent,
} from 'react';
import {
  Trash2,
  Edit2,
  Plus,
  Search,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Users,
  Settings,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Lock,
  Bell,
  User,
  Shield,
  ChevronRight,
  Mail,
  Loader2,
  Clock,
  Filter,
  ArrowLeft,
  FileText,
  ShoppingBag,
  MessageSquare,
  Phone,
  MapPin,
} from 'lucide-react';

// --- Types & Mock Data ---

type PlanStatus = 'Active' | 'Expired' | 'Inactive';
type PlanType = 'Basic' | 'Pro' | 'Premium';

export type UserType = {
  id: number;
  name: string;
  email: string;
  boxNo: string;
  status: PlanStatus;
  planExpiry: string;
  plan: PlanType;
};

type NotificationType = {
  id: number;
  title: string;
  message: string;
  time: string;
  type: 'order' | 'alert' | 'info';
  unread: boolean;
};

const INITIAL_USERS: UserType[] = [
  {
    id: 1,
    name: 'Alice Freeman',
    email: 'alice@example.com',
    boxNo: 'A-101',
    status: 'Active',
    planExpiry: 'Dec 18, 2025',
    plan: 'Premium',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    boxNo: 'B-205',
    status: 'Expired',
    planExpiry: 'Nov 10, 2025',
    plan: 'Basic',
  },
  {
    id: 3,
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    boxNo: 'A-102',
    status: 'Active',
    planExpiry: 'Jan 05, 2026',
    plan: 'Pro',
  },
  {
    id: 4,
    name: 'Diana Prince',
    email: 'diana@example.com',
    boxNo: 'C-309',
    status: 'Inactive',
    planExpiry: 'Oct 01, 2025',
    plan: 'Basic',
  },
  {
    id: 5,
    name: 'Evan Wright',
    email: 'evan@example.com',
    boxNo: 'B-206',
    status: 'Active',
    planExpiry: 'Dec 30, 2025',
    plan: 'Premium',
  },
];

const INITIAL_NOTIFICATIONS: NotificationType[] = [
  {
    id: 1,
    title: 'New Order Received',
    message: 'Order #1023 from Table 5 requires approval.',
    time: '2 min ago',
    type: 'order',
    unread: true,
  },
  {
    id: 2,
    title: 'Low Inventory Alert',
    message: 'Tomato Sauce is running low (below 10%).',
    time: '1 hour ago',
    type: 'alert',
    unread: true,
  },
  {
    id: 3,
    title: 'Daily Report Ready',
    message: 'Your daily sales report for Dec 14 is available.',
    time: '5 hours ago',
    type: 'info',
    unread: false,
  },
];

// --- Components ---

type RedirectScreenProps = {
  message?: string;
};

const RedirectScreen: React.FC<RedirectScreenProps> = ({
  message = 'Redirecting...',
}) => {
  return (
    <div className="fixed inset-0 bg-slate-50 z-50 flex flex-col items-center justify-center p-4 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center max-w-sm w-full text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
          <Loader2 className="text-indigo-600 animate-spin" size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{message}</h3>
        <p className="text-slate-500 text-sm">
          Please wait while we securely access your dashboard.
        </p>

        <div className="w-full bg-slate-100 h-1.5 mt-6 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full animate-progress-indeterminate" />
        </div>
      </div>
    </div>
  );
};

type LoginScreenProps = {
  onLogin: () => void;
};

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'login' | 'forgot' | 'success' | 'support'>(
    'login',
  );
  const [resetEmail, setResetEmail] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 800);
  };

  const handleForgotSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setView('success');
    }, 1500);
  };

  const handleSupportSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSupportSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Side - Dynamic Hero Section */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden flex-col items-center justify-center p-12 text-white">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-full h-full max-w-[800px] max-h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-900 to-slate-900 -translate-x-1/2 -translate-y-1/2" />

        <div className="relative z-10 max-w-lg text-center">
          {view === 'support' ? (
            <div className="text-left w-full animate-fade-in">
              <h2 className="text-3xl font-bold mb-8">Get in touch</h2>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                    <Phone className="text-indigo-400" size={28} />
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Call us directly</p>
                    <p className="text-xl font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                    <Mail className="text-indigo-400" size={28} />
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Email support</p>
                    <p className="text-xl font-medium">help@dishmanager.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                    <MapPin className="text-indigo-400" size={28} />
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Visit our office</p>
                    <p className="text-xl font-medium">
                      123 Restaurant Row, Food City
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl border border-white/10 animate-fade-in">
                <LayoutDashboard size={40} className="text-indigo-400" />
              </div>
              <h1 className="text-4xl font-bold mb-6 tracking-tight animate-fade-in">
                Manage Your Dish Management System with Confidence
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed animate-fade-in">
                Streamline your restaurant operations, monitor dish
                performance, manage inventory, and track orders—all from one
                secure and powerful admin dashboard designed for efficiency.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Right Side - Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 bg-slate-50 lg:bg-white overflow-y-auto">
        <div className="w-full max-w-md bg-white lg:bg-transparent p-8 lg:p-0 rounded-2xl shadow-xl lg:shadow-none my-auto">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard size={24} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">AdminPanel</h2>
          </div>

          {/* Login View */}
          {view === 'login' && (
            <div className="animate-fade-in space-y-8">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold text-slate-900">
                  Welcome back
                </h2>
                <p className="text-slate-500 mt-2">
                  Please enter your details to sign in.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative group">
                      <Mail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
                        size={20}
                      />
                      <input
                        type="email"
                        defaultValue="admin@example.com"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Password
                    </label>
                    <div className="relative group">
                      <Lock
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
                        size={20}
                      />
                      <input
                        type="password"
                        defaultValue="password"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setView('forgot')}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center transform active:scale-[0.98] ${
                    loading ? 'opacity-80 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              <p className="text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <span
                  onClick={() => {
                    setView('support');
                    setSupportSent(false);
                  }}
                  className="text-indigo-600 font-medium cursor-pointer hover:underline"
                >
                  Contact Support
                </span>
              </p>
            </div>
          )}

          {/* Forgot Password View */}
          {view === 'forgot' && (
            <div className="animate-fade-in space-y-8">
              <button
                onClick={() => setView('login')}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4 group"
              >
                <div className="p-1 rounded-full bg-slate-100 group-hover:bg-slate-200 transition-colors">
                  <ArrowLeft size={16} />
                </div>
                Back to Sign In
              </button>

              <div className="text-center lg:text-left">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600 lg:mx-0 mx-auto">
                  <Lock size={24} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Reset Password
                </h2>
                <p className="text-slate-500 mt-2">
                  Enter the email associated with your account and we'll send
                  you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleForgotSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
                      size={20}
                    />
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setResetEmail(e.target.value)
                      }
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                      placeholder="admin@example.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center transform active:scale-[0.98] ${
                    loading ? 'opacity-80 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Contact Support View */}
          {view === 'support' && (
            <div className="animate-fade-in space-y-6">
              <button
                onClick={() => setView('login')}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-2 group"
              >
                <div className="p-1 rounded-full bg-slate-100 group-hover:bg-slate-200 transition-colors">
                  <ArrowLeft size={16} />
                </div>
                Back to Sign In
              </button>

              {!supportSent ? (
                <>
                  <div className="text-center lg:text-left">
                    <h2 className="text-3xl font-bold text-slate-900">
                      Contact Support
                    </h2>
                    <p className="text-slate-500 mt-2">
                      Fill out the form below and we'll help you get started
                      with your account.
                    </p>
                  </div>

                  <form onSubmit={handleSupportSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Name
                        </label>
                        <input
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Subject
                      </label>
                      <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm text-slate-700">
                        <option>General Inquiry</option>
                        <option>Account Access</option>
                        <option>Billing Question</option>
                        <option>Technical Support</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm resize-none"
                        required
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center transform active:scale-[0.98] ${
                        loading ? 'opacity-80 cursor-not-allowed' : ''
                      }`}
                    >
                      {loading ? (
                        <Loader2 className="animate-spin" size={20} />
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="animate-fade-in text-center py-8">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                    <MessageSquare className="text-emerald-600" size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Message Sent!
                  </h2>
                  <p className="text-slate-500 max-w-xs mx-auto">
                    Thank you for contacting us. Our support team will get back
                    to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setView('login');
                      setSupportSent(false);
                    }}
                    className="mt-8 px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-all"
                  >
                    Return to Sign In
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Success View */}
          {view === 'success' && (
            <div className="animate-fade-in text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                <CheckCircle className="text-emerald-600" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Check your email
              </h2>
              <p className="text-slate-500 mb-8 leading-relaxed max-w-sm mx-auto">
                We've sent password reset instructions to <br />
                <span className="font-bold text-slate-900 block mt-1">
                  {resetEmail}
                </span>
              </p>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    window.open('mailto:');
                  }}
                  className="w-full py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all"
                >
                  Open Email App
                </button>

                <button
                  onClick={() => {
                    setView('login');
                    setResetEmail('');
                  }}
                  className="w-full py-3 text-slate-500 font-medium hover:text-slate-800 transition-colors"
                >
                  Skip, I'll check later
                </button>
              </div>

              <p className="text-xs text-slate-400 mt-8">
                Did not receive the email?{' '}
                <span
                  className="text-indigo-600 cursor-pointer hover:underline"
                  onClick={() => setView('forgot')}
                >
                  Click to resend
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

type SettingsViewProps = {
  userAvatar: string | null;
  onAvatarChange?: (avatar: string) => void;
};

const SettingsView: React.FC<SettingsViewProps> = ({
  userAvatar,
  onAvatarChange,
}) => {
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (onAvatarChange && typeof reader.result === 'string') {
          onAvatarChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
        <p className="text-slate-500">
          Manage your account preferences and system configurations
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 divide-y divide-slate-100">
        {/* Profile Section */}
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-sm bg-slate-200 flex items-center justify-center">
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={32} className="text-slate-500" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Admin User</h3>
              <p className="text-slate-500 text-sm">Super Administrator</p>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
            <button
              onClick={handleAvatarClick}
              className="ml-auto px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors"
            >
              Change Avatar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Display Name
              </label>
              <input
                defaultValue="Admin User"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                defaultValue="admin@platform.com"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-indigo-600" size={20} />
            <h3 className="font-bold text-slate-800">Security</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div>
                <p className="font-medium text-slate-800">
                  Two-Factor Authentication
                </p>
                <p className="text-sm text-slate-500">
                  Add an extra layer of security to your account
                </p>
              </div>
              <div
                onClick={() => setIsTwoFactorEnabled(!isTwoFactorEnabled)}
                className={`relative w-12 h-6 transition-colors duration-200 ease-in-out rounded-full cursor-pointer ${
                  isTwoFactorEnabled ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 shadow-sm ${
                    isTwoFactorEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>
            <button className="text-indigo-600 font-medium text-sm hover:underline">
              Change Password
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="text-indigo-600" size={20} />
            <h3 className="font-bold text-slate-800">Notifications</h3>
          </div>
          <div className="space-y-3">
            {[
              'Email notifications for new users',
              'Weekly performance reports',
              'System maintenance alerts',
            ].map((item, i) => (
              <label
                // eslint-disable-next-line react/no-array-index-key
                key={i}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <span className="text-slate-600 group-hover:text-slate-800 transition-colors">
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

type DashboardStatsProps = {
  users: UserType[];
  onNavigate: (tab: 'users' | 'dashboard' | 'settings') => void;
};

const DashboardStats: React.FC<DashboardStatsProps> = ({
  users,
  onNavigate,
}) => {
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === 'Active').length;
    const expired = users.filter((u) => u.status === 'Expired').length;

    const revenue = users.reduce((acc, user) => {
      const price =
        user.plan === 'Premium' ? 99 : user.plan === 'Pro' ? 49 : 19;
      return acc + (user.status === 'Active' ? price : 0);
    }, 0);

    return [
      {
        label: 'Total Users',
        value: total,
        icon: Users,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        link: 'users' as const,
      },
      {
        label: 'Active Plans',
        value: active,
        icon: CheckCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        link: 'users' as const,
      },
      {
        label: 'Expired Plans',
        value: expired,
        icon: AlertCircle,
        color: 'text-red-600',
        bg: 'bg-red-50',
        link: 'users' as const,
      },
      {
        label: 'Monthly Revenue',
        value: `$${revenue}`,
        icon: CreditCard,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        link: null,
      },
    ];
  }, [users]);

  const getDaysRemaining = (expiryStr: string) => {
    const today = new Date('2025-12-15');
    const expiry = new Date(expiryStr);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const expiringUsers = useMemo(() => {
    return users
      .filter((u) => u.status === 'Active')
      .map((u) => ({ ...u, daysLeft: getDaysRemaining(u.planExpiry) }))
      .filter((u) => u.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft)
      .slice(0, 5);
  }, [users]);

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <button
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            onClick={() => stat.link && onNavigate(stat.link)}
            className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 transition-all hover:shadow-md hover:-translate-y-1 text-left w-full group ${
              stat.link ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              {stat.link && (
                <ChevronRight
                  className="text-slate-300 group-hover:text-slate-500 transition-colors"
                  size={20}
                />
              )}
            </div>
            <h3 className="text-slate-500 text-sm font-medium">
              {stat.label}
            </h3>
            <p className="text-2xl font-bold text-slate-800 mt-1">
              {stat.value}
            </p>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            Subscription Expiry Alerts
          </h3>
          <button
            onClick={() => onNavigate('users')}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All Users
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {expiringUsers.length > 0 ? (
            expiringUsers.map((user) => (
              <div
                key={user.id}
                className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm">
                    {user.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {user.email} • Box {user.boxNo}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.daysLeft <= 3
                        ? 'bg-red-50 text-red-700 border border-red-100'
                        : user.daysLeft <= 7
                        ? 'bg-amber-50 text-amber-700 border border-amber-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    }`}
                  >
                    {user.daysLeft === 0
                      ? 'Expires Today'
                      : `${user.daysLeft} days left`}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Plan: {user.plan}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">
              No upcoming expirations found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

type UserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<UserType, 'id'>) => void;
  user: UserType | null;
};

const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  onSave,
  user,
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState<Omit<UserType, 'id'>>(
    user || {
      name: '',
      email: '',
      boxNo: '',
      plan: 'Basic',
      status: 'Active',
      planExpiry: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    },
  );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800">
            {user ? 'Edit User' : 'Add New User'}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Full Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="e.g. John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="john@example.com"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Box No.
              </label>
              <input
                name="boxNo"
                value={formData.boxNo}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                placeholder="A-000"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Plan
              </label>
              <select
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              >
                <option value="Basic">Basic</option>
                <option value="Pro">Pro</option>
                <option value="Premium">Premium</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex space-x-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors"
            >
              {user ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

type ConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
};

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-fade-in-up">
        <div className="p-6 text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="text-red-600" size={24} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
          <p className="text-slate-500 text-sm mb-6">{message}</p>
          <div className="flex space-x-3 justify-center">
            <button
              onClick={onClose}
              className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 shadow-lg shadow-red-200 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

type UserManagementProps = {
  users: UserType[];
  onEdit: (user: UserType) => void;
  onAdd: () => void;
};

const UserManagement: React.FC<UserManagementProps> = ({
  users,
  onEdit,
  onAdd,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'All' | PlanStatus
  >('All');

  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.boxNo.toLowerCase().includes(term);

    const matchesStatus =
      statusFilter === 'All' || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Users</h2>
          <p className="text-slate-500">Manage your platform and users</p>
        </div>
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          {/* Filter Dropdown */}
          <div className="relative">
            <Filter
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'All' | PlanStatus)
              }
              className="w-full sm:w-auto pl-10 pr-8 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm appearance-none cursor-pointer text-slate-600 font-medium"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Expired">Expired</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <ChevronRight className="rotate-90" size={14} />
            </div>
          </div>

          <div className="relative flex-1 sm:w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
            />
          </div>
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 justify-center"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add User</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Box No.
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Plan Status
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Plan Expiry
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
                          {user.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <div className="font-medium text-slate-800">
                            {user.name}
                          </div>
                          <div className="text-sm text-slate-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold border border-slate-200">
                        {user.boxNo}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-slate-800">
                          {user.plan}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === 'Active'
                                ? 'bg-emerald-500'
                                : user.status === 'Expired'
                                ? 'bg-red-500'
                                : 'bg-amber-500'
                            }`}
                          />
                          <span
                            className={`text-xs font-medium ${
                              user.status === 'Active'
                                ? 'text-emerald-600'
                                : user.status === 'Expired'
                                ? 'text-red-600'
                                : 'text-amber-600'
                            }`}
                          >
                            {user.status}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {user.planExpiry}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEdit(user)}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    No users found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<
    'users' | 'dashboard' | 'settings'
  >('users');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string | null>(null);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] =
    useState<NotificationType[]>(INITIAL_NOTIFICATIONS);
  const notificationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleNotifications = () =>
    setIsNotificationsOpen((open) => !open);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const [users, setUsers] = useState<UserType[]>(INITIAL_USERS);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserType | null>(null);

  const handleLogin = () => {
    setIsRedirecting(true);
    setTimeout(() => {
      setIsRedirecting(false);
      setIsAuthenticated(true);
      setActiveTab('dashboard');
    }, 2000);
  };

  const handleEditUser = (user: UserType) => {
    setEditingUser(user);
    setIsUserModalOpen(true);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (formData: Omit<UserType, 'id'>) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u)),
      );
    } else {
      const newUser: UserType = {
        ...formData,
        id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
      };
      setUsers((prev) => [...prev, newUser]);
    }
  };

  const handleDeleteRequest = (user: UserType) => {
    setUserToDelete(user);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
    }
    setIsConfirmOpen(false);
    setUserToDelete(null);
  };

  if (!isAuthenticated && !isRedirecting) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (isRedirecting) {
    return <RedirectScreen />;
  }

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-900 animate-fade-in">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <LayoutDashboard className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                AdminPanel
              </span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'users'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Users size={20} />
              <span className="font-medium">Users</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'settings'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </nav>

          <div className="p-4 border-t border-slate-800">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-all"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 z-10 relative">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            {/* Notification Bell */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={toggleNotifications}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative focus:outline-none"
              >
                <Bell size={20} />
                {notifications.some((n) => n.unread) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
                )}
              </button>

              {/* Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in-up origin-top-right">
                  <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="font-semibold text-slate-800">
                      Notifications
                    </h3>
                    <button
                      onClick={markAllRead}
                      className="text-xs text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 cursor-pointer group ${
                            notification.unread ? 'bg-indigo-50/30' : ''
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-2">
                              {notification.type === 'order' && (
                                <ShoppingBag
                                  size={14}
                                  className="text-emerald-500"
                                />
                              )}
                              {notification.type === 'alert' && (
                                <AlertCircle
                                  size={14}
                                  className="text-red-500"
                                />
                              )}
                              {notification.type === 'info' && (
                                <FileText
                                  size={14}
                                  className="text-blue-500"
                                />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  notification.unread
                                    ? 'text-indigo-900'
                                    : 'text-slate-700'
                                }`}
                              >
                                {notification.title}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                              {notification.time}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2 pl-5">
                            {notification.message}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-slate-400 text-sm">
                        No new notifications
                      </div>
                    )}
                  </div>
                  <div className="px-4 py-2 border-t border-slate-50 text-center">
                    <button className="text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                      View All Activity
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveTab('settings')}
              className="flex items-center gap-3 pl-4 border-l border-slate-200 hover:opacity-80 transition-opacity text-left"
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-800">
                  Admin User
                </div>
                <div className="text-xs text-slate-500">Super Admin</div>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Users size={20} className="text-slate-500" />
                )}
              </div>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'users' && (
              <UserManagement
                users={users}
                onEdit={handleEditUser}
                onAdd={handleAddUser}
              />
            )}
            {activeTab === 'dashboard' && (
              <DashboardStats users={users} onNavigate={setActiveTab} />
            )}
            {activeTab === 'settings' && (
              <SettingsView
                userAvatar={userAvatar}
                onAvatarChange={setUserAvatar}
              />
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSave={handleSaveUser}
        user={editingUser}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete User"
        message={
          userToDelete
            ? `Are you sure you want to delete ${userToDelete.name}?`
            : 'Are you sure you want to delete this user?'
        }
      />
    </div>
  );
};

export default App;

