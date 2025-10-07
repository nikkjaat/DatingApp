import { useState } from 'react';
import { X, Eye, EyeOff, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useForm } from 'react-hook-form';
import styles from '../styles/AuthModal.module.css';

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const { login, register, isLoading } = useAuth();
  const { register: formRegister, handleSubmit, formState: { errors }, reset } = useForm();

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    let result;
    if (mode === 'login') {
      result = await login(data.email, data.password);
    } else {
      result = await register(data);
    }

    if (result.success) {
      reset();
      onClose();
    }
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    reset();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          <X />
        </button>

        <div className={styles.header}>
          <div className={styles.logo}>
            <Heart />
          </div>
          <h2 className={styles.title}>
            {mode === 'login' ? 'Welcome Back' : 'Join LoveConnect'}
          </h2>
          <p className={styles.subtitle}>
            {mode === 'login' 
              ? 'Sign in to continue your journey' 
              : 'Start your love story today'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          {mode === 'register' && (
            <>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  {...formRegister('name', { required: 'Name is required' })}
                />
                {errors.name && <span className={styles.error}>{errors.name.message}</span>}
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Age</label>
                <input
                  type="number"
                  className={styles.input}
                  {...formRegister('age', { 
                    required: 'Age is required',
                    min: { value: 18, message: 'Must be 18 or older' }
                  })}
                />
                {errors.age && <span className={styles.error}>{errors.age.message}</span>}
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Location</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="City, State"
                  {...formRegister('location', { required: 'Location is required' })}
                />
                {errors.location && <span className={styles.error}>{errors.location.message}</span>}
              </div>
            </>
          )}

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email</label>
            <input
              type="email"
              className={styles.input}
              {...formRegister('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address'
                }
              })}
            />
            {errors.email && <span className={styles.error}>{errors.email.message}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <div className={styles.passwordInput}>
              <input
                type={showPassword ? 'text' : 'password'}
                className={styles.input}
                {...formRegister('password', { 
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters'
                  }
                })}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && <span className={styles.error}>{errors.password.message}</span>}
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={isLoading}
          >
            {isLoading ? 'Please wait...' : (mode === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <div className={styles.footer}>
          <p>
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button className={styles.switchBtn} onClick={switchMode}>
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;