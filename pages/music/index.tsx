import { useMemo, useState } from 'react'
import type { NextPage } from 'next'
import Link from 'next/link'
import Footer from '../../components/footer'
import NavBar from '../../components/navbar'
import MetaData from '../../components/metadata'
import TierList, { TierItem } from '../../components/tierList'
import musicAlbums from '../../data/musicAlbums.json'

type Album = {
    rating: number
    name: string
    image: string
    url: string
    artist?: string
    genre?: string
    year?: number
}

const albums = musicAlbums.albums as Album[]

type ArtistFilter = 'all' | 'Taylor Swift' | 'Olivia Rodrigo' | 'Lana Del Rey' | 'Conan Gray' | 'Anne-Marie'

const filterOptions: { value: ArtistFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'Taylor Swift', label: 'Taylor Swift' },
    { value: 'Olivia Rodrigo', label: 'Olivia Rodrigo' },
    { value: 'Lana Del Rey', label: 'Lana Del Rey' },
    { value: 'Conan Gray', label: 'Conan Gray' },
    { value: 'Anne-Marie', label: 'Anne-Marie' },
]

const toItems = (list: Album[]): TierItem[] =>
    list.map((a) => ({
        rating: a.rating,
        name: a.artist ? `${a.name} — ${a.artist}` : a.name,
        image: a.image,
        url: a.url,
        tooltip: [a.name, a.artist, a.year].filter(Boolean).join(' · '),
    }))

const Music: NextPage = () => {
    const [filter, setFilter] = useState<ArtistFilter>('all')

    const items = useMemo(() => {
        const filtered = filter === 'all' ? albums : albums.filter((a) => a.artist === filter)
        return toItems(filtered)
    }, [filter])

    return (
        <div className="min-h-screen flex flex-col">
            <MetaData
                title="Music albums · Alzobair Elkhalifa"
                description="A tier list of albums I love, rated from 10/10 down to 1/10."
            />
            <NavBar />

            <section className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 pt-16 md:pt-20 pb-8">
                <div className="grid md:grid-cols-2 gap-8 md:items-end">
                    <div>
                        <span className="section-title">Hobby · Music</span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                            Album <span className="gradient-text">tier list</span>.
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg leading-relaxed md:justify-self-end md:max-w-md">
                        Albums I keep coming back to, dropped into tiers from <span className="text-white">10/10</span> down to <span className="text-white">1/10</span>.
                    </p>
                </div>

                <div className="mt-8">
                    <Link href="/about"><a className="btn-outline-soft">← Back to about</a></Link>
                </div>
            </section>

            <section className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 pb-20">
                <div className="mb-4 flex items-center gap-2">
                    {filterOptions.map((opt) => (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => setFilter(opt.value)}
                            className={
                                'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ' +
                                (filter === opt.value
                                    ? 'bg-white text-slate-900 border-white'
                                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white')
                            }
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>

                <TierList items={items} tileAspect="1 / 1" />

                <p className="mt-4 text-xs text-slate-500">
                    Click a cover to open the album&apos;s page.
                </p>
            </section>

            <Footer />
        </div>
    )
}

export default Music
