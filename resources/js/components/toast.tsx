import { usePage } from '@inertiajs/react';
import { CheckCircle, XCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Toast() {
    const { flash } = usePage().props as any;
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState<'success' | 'error'>('success');

    useEffect(() => {
        if (flash.success) {
            setMessage(flash.success);
            setType('success');
            setShow(true);
            const timer = setTimeout(() => setShow(false), 5000);
            return () => clearTimeout(timer);
        } else if (flash.error) {
            setMessage(flash.error);
            setType('error');
            setShow(true);
            const timer = setTimeout(() => setShow(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!show) return null;

    return (
        <div className="fixed top-4 right-4 z-[100] animate-in fade-in duration-300">
            <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl shadow-lg border backdrop-blur bg-white/80 dark:bg-[#1E293B]/80 ${
                type === 'success' 
                    ? 'border-green-200 text-green-800' 
                    : 'border-red-200 text-red-800'
            }`}>
                {type === 'success' ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                    <XCircle className="h-6 w-6 text-red-500" />
                )}
                <p className="font-bold text-sm">{message}</p>
                <button 
                    onClick={() => setShow(false)}
                    className="ml-4 p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors"
                >
                    <X className="h-4 w-4 text-gray-400 dark:text-[#E2E8F0]/60" />
                </button>
            </div>
        </div>
    );
}
