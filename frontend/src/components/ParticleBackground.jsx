import { useCallback, useMemo } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

export default function ParticleBackground({ fullScreen = false }) {
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    const options = useMemo(() => ({
        fullScreen: fullScreen ? { enable: true, zIndex: 0 } : false,
        fpsLimit: 60,
        particles: {
            number: { value: fullScreen ? 160 : 80, density: { enable: true, area: 800 } },
            color: { value: ['#ffffff', '#E9D5FF', '#D8B4FE', '#00DBFF', '#C4B5FD'] },
            shape: { type: 'circle' },
            opacity: {
                value: { min: 0.05, max: 0.8 },
                animation: {
                    enable: true,
                    speed: 0.6,
                    minimumValue: 0.02,
                    sync: false,
                },
            },
            size: {
                value: { min: 0.3, max: 2.2 },
                animation: {
                    enable: true,
                    speed: 1,
                    minimumValue: 0.2,
                    sync: false,
                },
            },
            move: {
                enable: true,
                speed: 0.15,
                direction: 'none',
                random: true,
                straight: false,
                outModes: { default: 'out' },
            },
            links: {
                enable: false,
            },
            twinkle: {
                particles: {
                    enable: true,
                    frequency: 0.04,
                    opacity: 1,
                    color: { value: '#ffffff' },
                },
            },
        },
        interactivity: {
            events: {
                onHover: { enable: true, mode: 'bubble' },
                resize: { enable: true },
            },
            modes: {
                bubble: {
                    distance: 100,
                    size: 2.5,
                    duration: 2,
                    opacity: 0.9,
                },
            },
        },
        detectRetina: true,
    }), [fullScreen]);

    return (
        <Particles
            id={fullScreen ? 'starry-bg' : 'hero-particles'}
            init={particlesInit}
            options={options}
            style={fullScreen ? undefined : {
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'auto',
            }}
        />
    );
}
