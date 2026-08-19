import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  signOut: () => Promise<void>;
  loading: boolean;
  /**
   * IMPORTANTE (P0): `isStaff` sirve ÚNICAMENTE para decidir qué muestra la
   * interfaz (por ejemplo, si se monta el panel de administración). NUNCA
   * debe tratarse como un mecanismo de seguridad: cualquier operación
   * administrativa real está protegida de forma independiente por las
   * políticas RLS de Supabase (función `is_staff()` en la base de datos),
   * que se vuelven a evaluar en el servidor en cada petición sin importar lo
   * que este valor diga en el navegador.
   */
  isStaff: boolean;
  staffRole: string | null;
  staffLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  signOut: async () => {},
  loading: true,
  isStaff: false,
  staffRole: null,
  staffLoading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isStaff, setIsStaff] = useState(false);
  const [staffRole, setStaffRole] = useState<string | null>(null);
  const [staffLoading, setStaffLoading] = useState(true);

  useEffect(() => {
    // get session on initial load
    supabase?.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // listen for auth changes
    const {
      data: { subscription },
    } = supabase?.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    }) || { data: { subscription: { unsubscribe: () => {} } } };

    return () => subscription.unsubscribe();
  }, []);

  // Consulta la tabla `staff` (protegida por RLS: cada usuario solo ve su
  // propia fila) para saber si la sesión actual pertenece a un administrador
  // activo. Se re-ejecuta cada vez que cambia el usuario (login/logout).
  useEffect(() => {
    let cancelled = false;

    const checkStaff = async () => {
      if (!supabase || !user) {
        setIsStaff(false);
        setStaffRole(null);
        setStaffLoading(false);
        return;
      }
      setStaffLoading(true);
      const { data, error } = await supabase
        .from('staff')
        .select('role, active')
        .eq('user_id', user.id)
        .maybeSingle();

      if (cancelled) return;

      if (error || !data || !data.active) {
        setIsStaff(false);
        setStaffRole(null);
      } else {
        setIsStaff(true);
        setStaffRole(data.role);
      }
      setStaffLoading(false);
    };

    checkStaff();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const signOut = async () => {
    await supabase?.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{ session, user, signOut, loading, isStaff, staffRole, staffLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
