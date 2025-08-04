import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, totalBooks, recentBooks }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="mb-6">
                                <h3 className="text-lg font-medium text-gray-900">
                                    Selamat datang, {auth.user.name}!
                                </h3>
                                <p className="text-sm text-gray-600">Email: {auth.user.email}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <h4 className="font-medium text-blue-900">Total Buku Anda</h4>
                                    <p className="text-2xl font-bold text-blue-600">{totalBooks}</p>
                                </div>
                                
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <h4 className="font-medium text-green-900">Aksi Cepat</h4>
                                    <div className="mt-2 space-x-2">
                                        <Link
                                            href={route('books.index')}
                                            className="inline-flex items-center px-4 py-2 bg-green-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-green-700"
                                        >
                                            Lihat Buku
                                        </Link>
                                        <Link
                                            href={route('books.create')}
                                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700"
                                        >
                                            Tambah Buku
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {recentBooks.length > 0 && (
                                <div className="mt-8">
                                    <h4 className="font-medium text-gray-900 mb-4">Buku Terbaru Anda</h4>
                                    <div className="space-y-3">
                                        {recentBooks.map((book) => (
                                            <div key={book.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h5 className="font-medium">{book.title}</h5>
                                                    <p className="text-sm text-gray-600">{book.author}</p>
                                                </div>
                                                <Link
                                                    href={route('books.show', book.id)}
                                                    className="text-blue-600 hover:text-blue-800 text-sm"
                                                >
                                                    Lihat
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}