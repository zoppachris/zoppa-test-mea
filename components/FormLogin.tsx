'use client';

import React, { useState } from 'react';
import styles from '@/styles/FormLogin.module.css';
import api from '@/lib/axios/axiosClient';
import { useRouter } from 'next/navigation';
import { UserInfo } from '@/type/user';
import { useStorage } from '@/context/useStorage';

const FormLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { setUser } = useStorage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const payload = new URLSearchParams();
    payload.append('email', email);
    payload.append('password', password);

    try {
      const res = await api.post('/login', payload);

      if (res.data.status !== 200) {
        throw new Error('An error occured!');
      }

      const resData = res.data?.data as UserInfo;

      setUser(resData);

      router.push('/mea/my-course');
    } catch (error) {
      alert('Login gagal. Periksa email atau password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <p className={styles.subtitle}>Silahkan masuk ke akun Komunitas Mea kamu !</p>
      <form className={styles.container} onSubmit={handleSubmit}>
        <div className={styles.container}>
          <label className={styles.label} htmlFor="name">
            Nama Lengkap
          </label>
          <input
            required
            className={styles.input}
            type="text"
            name="email"
            placeholder="Masukkan Nama Lengkap"
          />
        </div>
        <div className={styles.container}>
          <label className={styles.label} htmlFor="password">
            Kata Sandi
          </label>
          <div className={styles.passwordWrapper}>
            <input
              required
              className={styles.input}
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Masukkan Nama Lengkap"
            />
            <button
              className={styles.showButton}
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
            >
              Show
            </button>
          </div>
        </div>

        <button className={styles.linkBtn} type="button">
          Lupa Kata Sandi?
        </button>

        <button disabled={isLoading} className="customBtn">
          Masuk
        </button>
      </form>
    </div>
  );
};

export default FormLogin;
