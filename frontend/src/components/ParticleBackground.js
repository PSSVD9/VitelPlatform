import { useCallback, useMemo } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { useTheme } from '../context/ThemeContext';

export default function ParticleBackground() {
  const { theme } = useTheme();
  
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(() => ({
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        resize: true
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.5 } }
      }
    },
    particles: {
      color: { value: theme === 'dark' ? ['#7C3AED', '#06B6D4'] : ['#6D28D9', '#0891B2'] },
      links: {
        color: theme === 'dark' ? '#7C3AED' : '#6D28D9',
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: { default: 'bounce' },
        random: true,
        speed: 0.8,
        straight: false
      },
      number: {
        density: { enable: true, area: 1200 },
        value: 60
      },
      opacity: {
        value: { min: 0.1, max: 0.5 },
        animation: { enable: true, speed: 1, minimumValue: 0.1, sync: false }
      },
      shape: { type: 'circle' },
      size: {
        value: { min: 1, max: 3 },
        animation: { enable: true, speed: 2, minimumValue: 1, sync: false }
      }
    },
    detectRetina: true
  }), [theme]);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={options}
      className="absolute inset-0 z-0"
    />
  );
}
