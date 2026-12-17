import type { NextPage } from 'next'
import Footer from '../../components/footer'
import NavBar from '../../components/navbar'
import MetaData from '../../components/metadata'

const Codas: NextPage = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <MetaData
                title="CoDaS Motivation Video · Alzobair Elkhalifa"
                description="My motivation video for the CoDaS master's program application."
            />
            <NavBar />

            <section className="relative z-10 max-w-5xl mx-auto w-full px-5 md:px-8 lg:px-12 pt-16 md:pt-20 pb-16">
                <span className="section-title">CoDaS Master&apos;s Application</span>
                <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                    <span className="text-white">Motivation </span>
                    <span className="gradient-text">video.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-slate-400 text-lg leading-relaxed">
                    A short video explaining why I&apos;m applying for the CoDaS master&apos;s program.
                </p>

                <div className="mt-10 surface p-3 md:p-4">
                    <div className="rounded-lg overflow-hidden bg-black">
                        <video
                            className="w-full aspect-video"
                            controls
                            playsInline
                            preload="metadata"
                            src="/videos/codas_master.mp4"
                        >
                            <track
                                kind="captions"
                                src="/videos/codas_master.vtt"
                                srcLang="en"
                                label="English"
                                default
                            />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Codas
