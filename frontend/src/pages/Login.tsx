import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

interface VerifyResponse {
  accessToken: string;
  refreshToken: string;
  isNewUser: boolean;
  userId?: string;
}

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'domain-request' | 'request-submitted'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/auth/request-otp', { email });
      setStep('otp');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to send login code';
      if (msg.toLowerCase().includes('registered') || msg.toLowerCase().includes('not allowed')) {
        setError("Your college isn't registered yet");
        setStep('domain-request');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post<VerifyResponse>('/auth/verify-otp', { email, otp });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      if (res.data.userId) {
        localStorage.setItem('userId', res.data.userId);
      }

      if (res.data.isNewUser) {
        navigate('/onboarding');
      } else {
        navigate('/main');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleDomainRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const domain = email.split('@')[1];
    if (!domain) {
      setError('Invalid email address');
      setLoading(false);
      return;
    }

    try {
      await api.post('/auth/domain-request', {
        email,
        domain,
        college_name: collegeName,
      });
      setStep('request-submitted');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit domain request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">StudyMate</h1>
        
        {step === 'email' && (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">College Email</label>
              <input
                type="email"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                placeholder="student@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Sending Code...' : 'Send Login Code'}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Verification Code</label>
                <span className="text-xs text-gray-500">{email}</span>
              </div>
              <input
                type="text"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-center tracking-widest text-xl font-mono"
                placeholder="000000"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Verifying...' : 'Verify & Enter'}
            </button>
            <button
              type="button"
              onClick={() => { setStep('email'); setError(''); }}
              className="w-full text-xs text-gray-500 hover:text-gray-700 text-center"
            >
              Change email address
            </button>
          </form>
        )}

        {step === 'domain-request' && (
          <form onSubmit={handleDomainRequest} className="space-y-4">
            <div className="text-center mb-2">
              <p className="text-red-600 font-semibold">{error}</p>
              <p className="text-sm text-gray-500 mt-1">
                Request access to add your college domain (<strong>{email.split('@')[1]}</strong>) to StudyMate.
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">College Name</label>
              <input
                type="text"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. Stanford University"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Submitting...' : 'Request Access'}
            </button>
            <button
              type="button"
              onClick={() => { setStep('email'); setError(''); }}
              className="w-full bg-gray-100 text-gray-700 p-2 rounded-md hover:bg-gray-200 transition"
            >
              Back to Login
            </button>
          </form>
        )}

        {step === 'request-submitted' && (
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
            <h3 className="text-lg font-semibold text-gray-800">Request Submitted!</h3>
            <p className="text-sm text-gray-600">
              We have received your request for <strong>{collegeName}</strong>. You will be able to log in once your college domain is approved.
            </p>
            <button
              type="button"
              onClick={() => { setStep('email'); setError(''); setCollegeName(''); }}
              className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

