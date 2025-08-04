import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth }) {
    const features = [
        {
            icon: '📚',
            title: 'Koleksi Lengkap',
            description: 'Ribuan buku dari berbagai genre dan kategori tersedia untuk Anda'
        },
        {
            icon: '🔍',
            title: 'Pencarian Mudah',
            description: 'Temukan buku favorit Anda dengan sistem pencarian yang canggih'
        },
        {
            icon: '💎',
            title: 'Kualitas Terjamin',
            description: 'Buku-buku berkualitas tinggi dengan kondisi terawat'
        },
        {
            icon: '🌟',
            title: 'Pengalaman Premium',
            description: 'Nikmati pengalaman membaca yang tak terlupakan'
        }
    ];

    const stats = [
        { number: '10,000+', label: 'Koleksi Buku' },
        { number: '5,000+', label: 'Anggota Aktif' },
        { number: '50+', label: 'Genre Tersedia' },
        { number: '24/7', label: 'Akses Online' }
    ];

    return (
        <>
            <Head title="Perpustakaan Digital - Rumah Buku Anda" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
                {/* Navigation */}
                <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <div className="flex items-center space-x-2">
                                <div className="text-2xl">📖</div>
                                <h1 className="text-xl font-bold text-gray-900">BookLibrary</h1>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <div className="flex space-x-3">
                                        <Link
                                            href={route('login')}
                                            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                                        >
                                            Daftar
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                                Selamat Datang di{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                    Perpustakaan Digital
                                </span>
                            </h1>
                            
                            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                                Jelajahi dunia pengetahuan tanpa batas. Kelola koleksi buku pribadi Anda dan 
                                temukan inspirasi baru setiap hari bersama kami.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:scale-105"
                                    >
                                        Kelola Koleksi Anda
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:scale-105"
                                        >
                                            Mulai Sekarang
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg"
                                        >
                                            Masuk
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Background decoration */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">📚</div>
                        <div className="absolute top-32 right-20 text-4xl opacity-10 animate-pulse">✨</div>
                        <div className="absolute bottom-20 left-20 text-5xl opacity-10 animate-bounce delay-300">📖</div>
                        <div className="absolute bottom-32 right-10 text-3xl opacity-10 animate-pulse delay-500">🌟</div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-white/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-600 font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Mengapa Memilih Kami?
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Kami menyediakan pengalaman terbaik untuk pengelolaan koleksi buku pribadi Anda
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-100">
                                    <div className="text-4xl mb-4 text-center">{feature.icon}</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-center">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Siap Memulai Perjalanan Literasi Anda?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8">
                            Bergabunglah dengan ribuan pembaca lainnya dan mulai kelola koleksi buku impian Anda hari ini
                        </p>
                        
                        {!auth.user && (
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href={route('register')}
                                    className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg"
                                >
                                    Daftar Gratis Sekarang
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                                >
                                    Sudah Punya Akun?
                                </Link>
                            </div>
                        )}
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <div className="text-2xl">📖</div>
                                <h3 className="text-xl font-bold">BookLibrary</h3>
                            </div>
                            <p className="text-gray-400 mb-6">
                                Platform terpercaya untuk mengelola koleksi buku pribadi Anda
                            </p>
                            <div className="flex justify-center space-x-6 text-sm text-gray-400">
                                <a href="#" className="hover:text-white transition-colors">Tentang Kami</a>
                                <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
                                <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
                                <a href="#" className="hover:text-white transition-colors">Kontak</a>
                            </div>
                            <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-400">
                                &copy; 2025 BookLibrary. Semua hak dilindungi.
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}