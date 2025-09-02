'use client';

import AuthForm from '../../components/AuthForm';
import authService from '../../services/authService';
import { IUser } from '../../models/User';
import { useRouter } from 'next/navigation';

const SignupPage = () => {
  const router = useRouter();

  const handleSignup = async (user: IUser) => {
    try {
      await authService.signup(user);
      router.push('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Sign Up</h1>
      <AuthForm onSubmit={handleSignup} />
    </div>
  );
};

export default SignupPage;
