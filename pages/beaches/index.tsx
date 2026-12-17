import { useMemo, useState } from 'react'
import type { GetStaticProps, NextPage } from 'next'
import Link from 'next/link'
import Footer from '../../components/footer'
import NavBar from '../../components/navbar'
import MetaData from '../../components/metadata'
import TierList, { TierItem } from '../../components/tierList'
import beachesData from '../../data/beaches.json'

type Beach = {
    rating: number
    name: string
    image: string
    url: string
    location?: string
}

const beaches = beachesData.beaches as Beach[]

type CountryFilter = 'all' | 'UAE'

const filterOptions: { value: CountryFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'UAE', label: 'UAE' },
]

const toItems = (list: Beach[]): TierItem[] =>
    list.map((b) => ({
        rating: b.rating,
        name: b.name,
        image: b.image,
        url: b.url,
        tooltip: [b.name, b.location].filter(Boolean).join(' · '),
    }))

const Beaches: NextPage = () => {
    const [filter, setFilter] = useState<CountryFilter>('all')

    const items = useMemo(() => {
        const filtered = filter === 'all' ? beaches : beaches.filter((b) => b.location?.includes(filter))
        return toItems(filtered)
    }, [filter])

    return (
        <div className="min-h-screen flex flex-col">
            <MetaData
                title="Beaches · Alzobair Elkhalifa"
                description="A tier list of beaches I like, rated from 10/10 down to 1/10."
            />
            <NavBar />

            <section className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 pt-16 md:pt-20 pb-8">
                <div className="grid md:grid-cols-2 gap-8 md:items-end">
                    <div>
                        <span className="section-title">Hobby · Beaches</span>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                            Beach <span className="gradient-text">tier list</span>.
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg leading-relaxed md:justify-self-end md:max-w-md">
                        Beaches I love, dropped into tiers from <span className="text-white">10/10</span> down to <span className="text-white">1/10</span>. Click a photo to open it on Google Maps.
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

                <TierList items={items} tileAspect="2 / 3" />

                <p className="mt-4 text-xs text-slate-500">
                    Click a photo to open its location on Google Maps.
                </p>
            </section>

            <Footer />
        </div>
    )
}

export default Beaches

// Dev-only page: in a production build NODE_ENV is 'production', so this route 404s there and only works on localhost.
export const getStaticProps: GetStaticProps = async () => {
    if (process.env.NODE_ENV === 'production') {
        return { notFound: true }
    }
    return { props: {} }
}
