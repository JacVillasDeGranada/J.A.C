import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# 1. Add Recovery States
old_states = """  const [galImageUrl, setGalImageUrl] = useState('');
  const [galDescription, setGalDescription] = useState('');"""
new_states = """  const [galImageUrl, setGalImageUrl] = useState('');
  const [galDescription, setGalDescription] = useState('');
  
  // Recovery State
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);
  const [recoveryStep, setRecoveryStep] = useState<'options' | 'recover' | 'change' | 'success'>('options');
  const [recoveryInput, setRecoveryInput] = useState('');
  const [newPassword, setNewPassword] = useState('');"""
if old_states in content:
    content = content.replace(old_states, new_states)
else:
    print("old_states not found")

# 2. Update handleAuthenticate
old_auth = """  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim();
    if (clean === '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]') {
      setIsAuthenticated(true);
      setIsSuperuser(true);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };"""
new_auth = """  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim();
    const currentPass = localStorage.getItem('VILLAS_ADMIN_PASS') || '[CREDENCIAL_HISTORICA_ELIMINADA_P0.1]';
    if (clean === currentPass) {
      setIsAuthenticated(true);
      setIsSuperuser(true);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };
  
  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recoveryStep === 'options') return;
    if (recoveryStep === 'recover') {
      // Simulate sending to email/whatsapp
      setRecoveryStep('success');
    }
    if (recoveryStep === 'change') {
      if (newPassword.length < 6) {
        alert('La nueva contraseña debe tener al menos 6 caracteres.');
        return;
      }
      localStorage.setItem('VILLAS_ADMIN_PASS', newPassword);
      setRecoveryStep('success');
    }
  };"""
if old_auth in content:
    content = content.replace(old_auth, new_auth)
else:
    print("old_auth not found")

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)

