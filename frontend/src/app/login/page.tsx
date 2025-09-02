'use client';

import AuthForm from '../../components/AuthForm';
import authService from '../../services/authService';
import { IUser } from '../../models/User';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  const router = useRouter();

  const handleLogin = async (user: IUser) => {
    try {
      await authService.login(user);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <AuthForm onSubmit={handleLogin} isLogin />
    </div>
  );
};

export default LoginPage;
