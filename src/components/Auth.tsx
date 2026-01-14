import { useState } from 'react';
import { account, ID } from '../config/appwrite';

function Auth({ onLoginSuccess }: { onLoginSuccess: (user: any) => void }) {
    const [isLogin, setIsLogin] = useState<any>(true);
    const [formData, setFormData] = useState({ email: '', password: '', name: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isLogin) {
                //login - create new session by email and password
                await account.createEmailPasswordSession(formData.email, formData.password);
            } else {
                //create account and login then
                await account.create({
                    userId: ID.unique(),
                    email: formData.email,
                    password: formData.password,
                    name: formData.name
                });
                await account.createEmailPasswordSession(formData.email, formData.password);
            }

            const user = account.get();
            onLoginSuccess(user);
        } catch (error: any) {
            alert('Error!!!' + error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className='bg-pink-500 width=50%'>
            <h2>{isLogin ? 'Login' : 'Register'}</h2>
            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <input type="text"
                        placeholder='Your Name'
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                )}

                <input type="text"
                    placeholder='Your Email' required
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                />

                <input type="password"
                    placeholder='Your password'
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Processing...' : (isLogin ? 'Login' : 'Resgister')}
                </button>
            </form>
            <button className='toggle-btn' onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'New Customer? Register Now' : 'Sign in to an existing account'}
            </button>
        </div>
    );
}

export default Auth;