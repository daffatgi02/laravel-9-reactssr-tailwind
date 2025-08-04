import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ auth, book }) {
    const formatPrice = (price) => {
        if (!price) return '-';
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR'
        }).format(price);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Detail Buku
                    </h2>
                    <Link
                        href={route('books.index')}
                        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Kembali
                    </Link>
                </div>
            }
        >
            <Head title={`Detail Buku - ${book.title}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Main Content */}
                                <div className="md:col-span-2">
                                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
                                    <p className="text-xl text-gray-600 mb-4">oleh {book.author}</p>
                                    
                                    {book.description && (
                                        <div className="mb-6">
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Deskripsi</h3>
                                            <p className="text-gray-700 leading-relaxed">{book.description}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Sidebar Info */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Buku</h3>
                                    <div className="space-y-3">
                                        {book.pages && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">Jumlah Halaman:</span>
                                                <p className="text-gray-900">{book.pages} halaman</p>
                                            </div>
                                        )}
                                        
                                        {book.price && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">Harga:</span>
                                                <p className="text-gray-900 font-semibold">{formatPrice(book.price)}</p>
                                            </div>
                                        )}
                                        
                                        {book.isbn && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">ISBN:</span>
                                                <p className="text-gray-900">{book.isbn}</p>
                                            </div>
                                        )}
                                        
                                        <div>
                                            <span className="text-sm font-medium text-gray-500">Ditambahkan:</span>
                                            <p className="text-gray-900">{new Date(book.created_at).toLocaleDateString('id-ID')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-8 flex space-x-4">
                                <Link
                                    href={route('books.edit', book.id)}
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Edit Buku
                                </Link>
                                <Link
                                    href={route('books.index')}
                                    className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Kembali ke Daftar
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}