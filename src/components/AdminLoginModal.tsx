import React, { useState } from 'react';
import { Shield, Lock, User, Eye, EyeOff, X, KeyRound, AlertCircle, ArrowLeft } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onShowToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onShowToast
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Validating credentials
      if (username.trim() === 'admin' && password === 'asb.123456') {
        setUsername('');
        setPassword('');
        setErrorMsg('');
        onSuccess();
      } else {
        setErrorMsg('نام کاربری یا رمز عبور وارد شده نادرست است.');
        onShowToast('اطلاعات ورود نادرست است', 'error');
      }
    }, 400);
  };

  const handleClose = () => {
    setUsername('');
    setPassword('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      id="admin-login-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        id="admin-login-modal-card"
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-[#c0c8c3]/30 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#00261b] text-white p-6 sm:p-7 relative text-center">
          <button
            onClick={handleClose}
            className="absolute top-5 left-5 p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title="بستن"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-2xl bg-[#a9eecd]/20 text-[#a9eecd] mx-auto flex items-center justify-center mb-3 shadow-inner">
            <Shield className="w-8 h-8" />
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
            ورود به پیشخوان مدیریت
          </h3>
          <p className="text-xs text-white/70">
            جهت ورود به پنل، اطلاعات کاربری مدیر را وارد نمایید
          </p>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Username Input */}
          <div>
            <label className="block text-xs font-bold text-[#00261b] mb-1.5">
              نام کاربری
            </label>
            <div className="relative">
              <input
                type="text"
                required
                autoFocus
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="نام کاربری (admin)"
                className="w-full bg-[#f3f4f1] text-[#191c1b] placeholder:text-[#717974] text-sm px-4 py-3 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/30 border border-transparent focus:border-[#0b3d2e] transition-all dir-ltr text-right"
              />
              <User className="w-4 h-4 text-[#717974] absolute right-3.5 top-3.5" />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold text-[#00261b] mb-1.5">
              رمز عبور
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="رمز عبور"
                className="w-full bg-[#f3f4f1] text-[#191c1b] placeholder:text-[#717974] text-sm px-10 py-3 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d2e]/30 border border-transparent focus:border-[#0b3d2e] transition-all dir-ltr text-right font-mono"
              />
              <Lock className="w-4 h-4 text-[#717974] absolute right-3.5 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3.5 top-3.5 text-[#717974] hover:text-[#00261b] transition-colors"
                title={showPassword ? 'مخفی کردن رمز' : 'نمایش رمز'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isLoading}
              id="admin-login-submit-btn"
              className="w-full py-3.5 px-4 bg-[#0b3d2e] hover:bg-[#00261b] text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading ? (
                <span>در حال اعتبارسنجی...</span>
              ) : (
                <>
                  <span>ورود به پنل مدیریت</span>
                  <ArrowLeft className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
