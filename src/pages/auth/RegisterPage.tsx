import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { ModernIcon } from '../../components/ModernIcon';
import { Mail, Lock, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { LogoCoatOfArms } from '../../components/LogoCoatOfArms';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    if (!supabase) {
        setError('Supabase client is not initialized.');
        setLoading(false);
        return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center space-y-6 bg-stone-900/60 p-8 rounded-3xl border border-stone-800 backdrop-blur-md shadow-2xl">
          <div className="mx-auto w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-extrabold text-stone-100 font-serif">¡Registro Exitoso!</h2>
          <p className="text-stone-300">
            Hemos enviado un enlace de confirmación a tu correo electrónico. 
            Por favor, verifica tu bandeja de entrada para activar tu cuenta.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="w-full mt-6 py-3.5 px-4 rounded-xl text-sm font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 transition-all"
          >
            Ir a Iniciar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-stone-900/60 p-8 rounded-3xl border border-stone-800 backdrop-blur-md shadow-2xl">
        <div className="flex flex-col items-center">
          <LogoCoatOfArms size="lg" />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-stone-100 font-serif">
            Crear Cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-stone-400">
            Únete a la comunidad de Villas de Granada
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
          {error && (
            <div className="p-4 rounded-xl bg-red-950/50 border border-red-900/50 flex items-start gap-3">
              <ModernIcon icon={AlertCircle} className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1.5">Correo Electrónico</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-stone-700 rounded-xl leading-5 bg-stone-950/50 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 sm:text-sm transition-all"
                  placeholder="tu@correo.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1.5">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-stone-700 rounded-xl leading-5 bg-stone-950/50 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 sm:text-sm transition-all"
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Creando cuenta...' : (
                <span className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Registrarse
                </span>
              )}
            </button>
          </div>
          
          <div className="text-center mt-4 text-sm text-stone-400">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-medium text-amber-500 hover:text-amber-400 transition-colors">
              Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
