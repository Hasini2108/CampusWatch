import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Users, Settings, Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// ========================================
// Login Page — Adapts to role param
// ========================================

const roleConfig = {
    student: {
        title: 'Student Login',
        subtitle: 'Use your college email to sign in',
        icon: Users,
        gradient: 'from-primary-500 to-primary-700',
        accentColor: 'primary',
        showRegister: true,
    },
    committee: {
        title: 'Committee Login',
        subtitle: 'Credentials provided by administration',
        icon: Shield,
        gradient: 'from-accent-500 to-accent-700',
        accentColor: 'accent',
        showRegister: false,
    },
    admin: {
        title: 'Admin Login',
        subtitle: 'Authorized personnel only',
        icon: Settings,
        gradient: 'from-success-500 to-success-600',
        accentColor: 'success',
        showRegister: false,
    },
};

const Login = () => {
    const { role } = useParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const config = roleConfig[role] || roleConfig.student;
    const Icon = config.icon;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(role, email, password);
            // Redirect based on role
            const dashboardRoutes = {
                student: '/dashboard/student',
                committee: '/dashboard/committee',
                admin: '/dashboard/admin',
            };
            navigate(dashboardRoutes[role] || '/dashboard/student');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '3s' }} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-md"
            >
                {/* Back Button */}
                <motion.button
                    whileHover={{ x: -4 }}
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 text-sm font-medium transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </motion.button>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-glass p-8 relative overflow-hidden">
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${config.gradient}`} />

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.gradient} flex items-center justify-center mx-auto mb-4`}>
                            <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">{config.title}</h1>
                        <p className="text-sm text-gray-500 mt-1">{config.subtitle}</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-danger-50 text-danger-600 text-sm px-4 py-3 rounded-xl mb-6 font-medium"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                {role === 'student' ? 'College Email' : 'Username'}
                            </label>
                            <input
                                type={role === 'student' ? 'email' : 'text'}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={role === 'student' ? 'you@college.edu' : 'Enter username'}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all pr-12"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={loading}
                            className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${config.gradient} text-white font-semibold shadow-primary-glow hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60`}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </motion.button>
                    </form>

                    {/* Register Link (Student only) */}
                    {config.showRegister && (
                        <p className="text-center text-sm text-gray-500 mt-6">
                            Don't have an account?{' '}
                            <button className="text-primary-600 font-semibold hover:underline">
                                Create one
                            </button>
                        </p>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
