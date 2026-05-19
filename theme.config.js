import net4satsLogo from './src/assets/net4sats-logo-colour.png';
import net4satsIcon from './src/assets/net4sats-icon-white.png';

export default {
  brand: {
    name: 'net4sats',
    logo: net4satsLogo,
    icon: net4satsIcon,
    poweredByText: 'TollGate',
    poweredByUrl: 'https://tollgate.me/',
  },

  colors: {
    cta: '#f60',
    ctaTransparent: 'rgba(255, 102, 0, .8)',
    background: '#080e1d',
    black: '#111',
    foreground: '#fff',
    particleLine: '#f60',
  },

  pwa: {
    enabled: true,
    themeColor: '#f60',
    backgroundColor: '#080e1d',
    icons: {
      192: net4satsIcon,
      512: net4satsIcon,
    },
  },

  features: {
    sizeSelector: true,
    pwaModal: false,
  },
};
