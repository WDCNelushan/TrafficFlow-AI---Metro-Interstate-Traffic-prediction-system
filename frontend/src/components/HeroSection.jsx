import { motion } from "motion/react";

import {
    ArrowDown,
    Gauge,
    ShieldCheck,
} from "lucide-react";

import heroImage from "../assets/image1.jpg";


function HeroSection() {
    // Scroll to prediction section
    const goToPrediction = () => {
        document
            .getElementById("prediction")
            ?.scrollIntoView({
                behavior: "smooth",
            });
    };


    // Scroll to insights section
    const goToInsights = () => {
        document
            .getElementById("insights")
            ?.scrollIntoView({
                behavior: "smooth",
            });
    };


    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden pt-24"
        >

            {/* Traffic image background */}
            <motion.div
                initial={{
                    scale: 1.05,
                    opacity: 0,
                }}
                animate={{
                    scale: 1,
                    opacity: 1,
                }}
                transition={{
                    duration: 1.4,
                }}
                className="absolute inset-0"
            >
                <img
                    src={heroImage}
                    alt="Urban traffic"
                    className="h-full w-full object-cover"
                />
            </motion.div>


            {/* Main dark overlay */}
            <div className="absolute inset-0 bg-slate-950/35" />

            {/* Keep text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-900/25 to-transparent" />

            {/* Smooth transition */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/65" />
            <div className="absolute inset-0 bg-cyan-950/5" />


            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)",
                    backgroundSize: "55px 55px",
                }}
            />


            {/* Animated light effect */}
            <motion.div
                className="absolute left-[5%] top-[20%] h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl"
                animate={{
                    x: [0, 70, 0],
                    y: [0, 40, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                }}
            />


            <motion.div
                className="absolute bottom-[10%] right-[5%] h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
                animate={{
                    x: [0, -50, 0],
                    y: [0, -40, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                }}
            />


            {/* Main hero content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-10">

                {/* Left content */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: -50,
                    }}
                    animate={{
                        opacity: 1,
                        x: 0,
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                >

                    {/* Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/50 px-4 py-2 text-sm text-cyan-300 backdrop-blur-md">

                        <ShieldCheck className="h-4 w-4" />

                        AI-Powered Public Traffic Intelligence

                    </div>


                    {/* Main title */}
                    <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">

                        Smarter Traffic

                        <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                            Better Decisions
                        </span>

                    </h1>


                    {/* Description */}
                    <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">

                        A machine learning powered decision-support system
                        that predicts hourly traffic volume using time,
                        weather and environmental conditions.

                    </p>


                    {/* Main buttons */}
                    <div className="mt-9 flex flex-wrap gap-4">

                        <motion.button
                            whileHover={{
                                scale: 1.03,
                            }}
                            whileTap={{
                                scale: 0.97,
                            }}
                            onClick={goToPrediction}
                            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20"
                        >

                            <Gauge className="h-5 w-5" />

                            Predict Traffic

                        </motion.button>


                        <motion.button
                            whileHover={{
                                scale: 1.03,
                            }}
                            whileTap={{
                                scale: 0.97,
                            }}
                            onClick={goToInsights}
                            className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/50 px-6 py-4 font-medium text-white backdrop-blur-md transition hover:bg-white/10"
                        >

                            Explore Insights

                            <ArrowDown className="h-4 w-4" />

                        </motion.button>

                    </div>


                    {/* System capabilities */}
                    <div className="mt-12 flex flex-wrap gap-10">

                        <div>
                            <p className="text-2xl font-bold text-cyan-300">
                                Hourly
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                Traffic Forecasts
                            </p>
                        </div>


                        <div>
                            <p className="text-2xl font-bold text-cyan-300">
                                Weather
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                Aware Predictions
                            </p>
                        </div>


                        <div>
                            <p className="text-2xl font-bold text-cyan-300">
                                Early
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                Decision Support
                            </p>
                        </div>

                    </div>

                </motion.div>


            </div>


            {/* Scroll indicator */}
            <motion.button
                onClick={goToInsights}
                animate={{
                    y: [0, 8, 0],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                }}
                className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-slate-400"
                aria-label="Scroll to insights"
            >

                <ArrowDown className="h-6 w-6" />

            </motion.button>

        </section>
    );
}


export default HeroSection;