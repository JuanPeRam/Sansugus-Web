import PlayerStats from './PlayerStats'
import { playerData } from '../types'
import nullPlayer from '../../img/player.webp'
import { getPlayerPhotos } from '../../rendering/players_img';
import { ReactNode, useEffect, useState } from 'react';

const Player: React.FC<{ stats: playerData, totalStats: playerData, children: ReactNode }> = ({ stats, totalStats, children }) => {

    // Foto grande; si una no existe o no carga se prueba la siguiente y, al final, la silueta
    const [attempt, setAttempt] = useState(0)
    useEffect(() => setAttempt(0), [stats.Jugador, stats.Foto])
    const playerImage = getPlayerPhotos(stats, 'lg')[attempt] ?? nullPlayer
    const isNull = playerImage === nullPlayer

    return (
        <>
            <header className='page-hero'>
                <div className='page-hero-inner'>
                    <div className='mb-4'>{children}</div>
                    <span className='eyebrow'>Dorsal {stats.Dorsal != '' ? stats.Dorsal : '?'}</span>
                    <h1 className='page-title'>{stats.Jugador}</h1>
                </div>
            </header>
            <div className='page-container'>
                <div className='grid gap-4 md:gap-8 lg:grid-cols-2'>
                    <div className='panel panel-accent relative flex min-h-[20rem] items-end justify-center overflow-hidden bg-gradient-to-b from-secondary to-card md:min-h-[28rem]'>
                        <span className='absolute right-4 top-0 select-none font-display text-[11rem] leading-none text-white/[0.05] md:text-[16rem]'>
                            {stats.Dorsal != '' ? stats.Dorsal : '?'}
                        </span>
                        <img
                            src={playerImage}
                            alt={stats.Jugador + " Image"}
                            decoding='async'
                            onError={() => setAttempt((a) => a + 1)}
                            className={`relative max-h-[22rem] max-w-[80%] object-contain md:max-h-[34rem] ${isNull ? 'opacity-40 invert' : ''}`}
                            style={{ maskImage: 'linear-gradient(black 85%, transparent)', animation: 'faderight var(--fade-entry-time)' }}
                        />
                    </div>
                    <PlayerStats stats={stats} totalStats={totalStats} />
                </div>
            </div>
        </>
    )
};

export default Player
