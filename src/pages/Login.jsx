import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const loginSchema = yup.object({
    phoneNumber: yup.string().required('Phone number is required').matches(/^\+254\d{9}$/, 'Phone number must start with +254 followed by 9 digits'),
    password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
}).required();

export default function Login() {
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm({
        resolver: yupResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const userId = Date.now();

        if (data.phoneNumber === '+254712345678' && data.password === 'admin123') {
            const userData = {
                id: userId,
                phoneNumber: data.phoneNumber
            }
            localStorage.setItem("userData", JSON.stringify(userData));
            Swal.fire({
                title: "Login Successfully",
                icon: "success",
                draggable: true
            });
            navigate('/home');
        } else[
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Invalid phone number or password",
            })
        ]

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-gray-800 rounded-2xl shadow-xl p-8">
                    <div className="text-center mb-8">
                        <h1 className="mt-6 text-4xl font-bold text-white">You<span className='text-red-600'>Bloom</span></h1>
                        <h2 className="mt-6 text-2xl font-bold text-white">Sign in to your account</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {errors.root && (
                            <div className="bg-red-500/10 text-red-300 p-3 rounded-md text-sm">
                                {errors.root.message}
                            </div>
                        )}

                        <div>
                            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-200">
                                Phone Number
                            </label>
                            <div className="mt-1 relative">
                                <input
                                    id="phoneNumber"
                                    type="tel"
                                    placeholder="+254712345678"
                                    className={`block w-full rounded-md bg-gray-700 border-transparent px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.phoneNumber ? 'border-red-500 focus:ring-red-500' : ''
                                        }`}
                                    {...register('phoneNumber')}
                                />
                                {errors.phoneNumber && (
                                    <p className="mt-1 text-sm text-red-400">{errors.phoneNumber.message}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-200">
                                    Password
                                </label>
                                <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">
                                    Forgot password?
                                </a>
                            </div>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    type="password"
                                    className={`block w-full rounded-md bg-gray-700 border-transparent px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.password ? 'border-red-500 focus:ring-red-500' : ''
                                        }`}
                                    {...register('password')}
                                />
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Signing in...' : 'Sign in'}
                            </button>
                        </div>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-400">
                        Not a member?{' '}
                        <Link to="#" className="font-medium text-indigo-400 hover:text-indigo-300">
                            Start a 14 day free trial
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}