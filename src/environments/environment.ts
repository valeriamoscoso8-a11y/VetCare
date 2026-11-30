
export const environment = {
  production: false,

  firebase: {
    apiKey: 'AIzaSyBpokkpJrBBp-vKN1v1E6vCl8GWedzUUy8',
    authDomain: 'vetcare-32483.firebaseapp.com',
    projectId: 'vetcare-32483',
    storageBucket: 'vetcare-32483.firebasestorage.app',
    messagingSenderId: '174129554398',
    appId: '1:174129554398:web:6b4c40f1f4125cac6ef34f',
    measurementId: 'G-7NZBMEWMB9'
  },

  // Correos autorizados para el personal veterinario.
  personalEmails: [] as string[],

  // Cuenta propietaria de VetCare: acceso al panel administrativo y módulos clínicos.
  // Los demás registros continúan siendo clientes por defecto.
  adminEmails: ['valeriamoscoso8@gmail.com'] as string[]
};
