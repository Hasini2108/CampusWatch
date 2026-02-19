import { motion } from 'framer-motion';
import { Shield, Users, ArrowRight, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ========================================
// Landing Page — CampusWatch Home
// ========================================
const Home = () => {
    const navigate = useNavigate();

    const roles = [
        {
            title: 'Student',
            description: 'Raise complaints, upvote issues, and verify resolutions.',
            icon: Users,
            color: 'from-primary-500 to-primary-700',
            shadow: 'shadow-primary-glow',
            path: '/login/student',
        },
        {
            title: 'Committee',
            description: 'Screen complaints, assign urgency, and enforce deadlines.',
            icon: Shield,
            color: 'from-accent-500 to-accent-700',
            shadow: 'hover:shadow-[0_4px_20px_rgba(236,72,153,0.4)]',
            path: '/login/committee',
        },
        {
            title: 'Admin',
            description: 'Respond to complaints, upload proof, and resolve issues.',
            icon: CheckCircle,
            color: 'from-success-500 to-success-600',
            shadow: 'hover:shadow-[0_4px_20px_rgba(16,185,129,0.4)]',
            path: '/login/admin',
        },
    ];

    const stats = [
        { label: 'Complaints Resolved', value: '127', icon: CheckCircle },
        { label: 'Active Issues', value: '34', icon: Clock },
        { label: 'Student Participation', value: '89%', icon: TrendingUp },
    ];

    return (
        <div className="min-h-screen bg-background overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
                {/* Background gradient blobs */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" />
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }} />
                </div>

                <div className="relative z-10 max-w-6xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
                    >
                        <Shield className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-medium text-primary-600">Transparent. Accountable. Student-Powered.</span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                    >
                        <span className="gradient-text">CampusWatch</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        A community-verified campus grievance platform where every complaint is visible,
                        time-bound, and accountable. Your voice matters.
                    </motion.p>

                    {/* Stats Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16"
                    >
                        {stats.map((stat, i) => (
                            <div key={i} className="glass rounded-2xl px-6 py-4 flex items-center gap-3">
                                <stat.icon className="w-5 h-5 text-primary-600" />
                                <div className="text-left">
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-xs text-gray-500">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Role Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
                    >
                        {roles.map((role, i) => (
                            <motion.button
                                key={role.title}
                                whileHover={{ scale: 1.03, y: -4 }}
                                whileTap={{ scale: 0.98 }}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                                onClick={() => navigate(role.path)}
                                className={`group relative overflow-hidden rounded-2xl p-6 text-left bg-white shadow-card hover:shadow-card-hover transition-shadow duration-300`}
                            >
                                {/* Gradient top bar */}
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${role.color}`} />

                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4`}>
                                    <role.icon className="w-6 h-6 text-white" />
                                </div>

                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{role.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">{role.description}</p>

                                <div className="flex items-center gap-2 text-sm font-medium text-primary-600 group-hover:gap-3 transition-all">
                                    Login <ArrowRight className="w-4 h-4" />
                                </div>
                            </motion.button>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
