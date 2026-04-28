'use client';

import { useState, useEffect } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    captchaAnswer: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });

  // Generate new captcha on mount and after successful submission
  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 101),
      num2: Math.floor(Math.random() * 101),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate captcha
    const correctAnswer = captcha.num1 + captcha.num2;
    if (parseInt(formData.captchaAnswer) !== correctAnswer) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('sending');

    try {
      // TODO: Implement actual email sending via API
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', captchaAnswer: '' });
      generateCaptcha(); // Generate new captcha after successful submission
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col w-full">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Свържете се с нас</h2>

      {status === 'success' && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
          Съобщението е изпратено успешно! Ще се свържем с Вас скоро.
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
          Грешка! Моля, проверете дали отговорът на задачата е правилен.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Име *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            placeholder="Вашето име"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Имейл *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Телефон
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            placeholder="+359 xxx xxx xxx"
          />
        </div>

        <div className="flex-1">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Съобщение *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full h-full min-h-[120px] px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary resize-none"
            placeholder="Вашето съобщение..."
          />
        </div>

        <div className="mt-4">
          <label htmlFor="captchaAnswer" className="block text-sm font-medium text-gray-700 mb-1">
            Проверка за сигурност *
          </label>
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 px-4 py-2 rounded-md font-mono text-lg font-semibold">
              {captcha.num1} + {captcha.num2} = ?
            </div>
            <input
              type="number"
              id="captchaAnswer"
              name="captchaAnswer"
              value={formData.captchaAnswer}
              onChange={handleChange}
              required
              className="w-24 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              placeholder="?"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-primary text-white py-3 px-6 rounded-md font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'sending' ? 'Изпращане...' : 'Изпрати съобщение'}
        </button>

        <p className="text-sm text-gray-600">
          * Задължителни полета
        </p>
      </form>
    </div>
  );
}
