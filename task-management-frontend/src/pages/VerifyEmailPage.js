import React from 'react';
import { useParams } from 'react-router-dom';
import VerifyEmail from '../components/auth/VerifyEmail';

const VerifyEmailPage = () => {
  const { token } = useParams(); // Extract token from URL
  return <VerifyEmail token={token} />;
};

export default VerifyEmailPage;