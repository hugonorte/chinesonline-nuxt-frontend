import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  const firebaseConfig = {
    apiKey: config.public.firebase.apiKey as string,
    authDomain: config.public.firebase.authDomain as string,
    projectId: config.public.firebase.projectId as string,
    storageBucket: config.public.firebase.storageBucket as string,
    messagingSenderId: config.public.firebase.messagingSenderId as string,
    appId: config.public.firebase.appId as string,
  };

  // Inicializa o Firebase apenas uma vez (previne duplo init no HMR do Dev Server)
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  const auth = getAuth(app);

  // Expõe a instância para uso nos componentes como $firebaseAuth
  return {
    provide: {
      firebaseApp: app,
      firebaseAuth: auth,
    },
  };
});
