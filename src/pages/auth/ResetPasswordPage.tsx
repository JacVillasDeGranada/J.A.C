import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { ModernIcon } from '../../components/ModernIcon';
import { Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { LogoCoatOfArms } from '../../components/LogoCoatOfArms';

/**
 * P0 / SEC-04: página de destino del enlace que envía
 * supabase.auth.resetPasswordForEmail() (ver AdminDashboardModal.tsx y
 * LoginPage.tsx). Supabase agrega automáticamente a la URL los parámetros
 * necesarios para establecer una sesión de recuperación temporal; esta
 * página solo necesita pedir la nueva contraseña y llamar a
 * supabase.auth.updateUser(). Ninguna contraseña se envía nunca por correo
 * ni pasa por nuestro backend.
 */
export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Supabase establece automáticamente una sesión de recuperación al
    // procesar el enlace del correo (evento PASSWORD_RECOVERY). Esperamos
    // a que exista sesión antes de permitir el formulario.
    if (!supabase) {
      setError('Supabase no está configurado en este entorno.');
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) {
        setReady(true);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (!supabase) {
      setError('Supabase no está configurado en este entorno.');
      return;
    }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSuccess(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-stone-900/60 p-8 rounded-3xl border border-stone-800 backdrop-blur-md shadow-2xl">
        <div className="flex flex-col items-center">
          <LogoCoatOfArms size="lg" />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-stone-100 font-serif">
            Nueva Contraseña
          </h2>
          <p className="mt-2 text-center text-sm text-stone-400">
            Portal Comunitario Villas de Granada
          </p>
        </div>

        {success ? (
          <div className="space-y-6 text-center">
            <div className="flex justify-center py-2">
              <CheckCircle2 className="w-16 h-16 text-emerald-500" />
            </div>
            <p className="text-stone-300 text-sm">
              Tu contraseña se actualizó correctamente. Ya puedes iniciar sesión con ella.
            </p>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="w-full py-3.5 px-4 rounded-xl shadow-sm text-sm font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 transition-all"
            >
              Ir a Iniciar Sesión
            </button>
          </div>
        ) : !ready ? (
          <p className="text-center text-stone-400 text-sm">Verificando enlace de recuperación...</p>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 rounded-xl bg-red-950/50 border border-red-900/50 flex items-start gap-3">
                <ModernIcon icon={AlertCircle} className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <p className="text-sm text-red-200">{error}</p>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1.5">Nueva Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-stone-700 rounded-xl leading-5 bg-stone-950/50 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 sm:text-sm transition-all"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1.5">Confirmar Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-stone-500" />
                </div>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-stone-700 rounded-xl leading-5 bg-stone-950/50 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 sm:text-sm transition-all"
                  placeholder="Repite la contraseña"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl shadow-sm text-sm font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 transition-all"
            >
              {loading ? 'Guardando...' : 'Guardar Nueva Contraseña'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
