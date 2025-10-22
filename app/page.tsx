"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export default function MagicalBirthdaySurprise() {
  const [stage, setStage] = useState<"initial" | "bouquet" | "photos" | "certificate">("initial")

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[oklch(0.08_0.02_280)] via-[oklch(0.12_0.02_280)] to-[oklch(0.15_0.03_270)]">
      {/* Ambient sparkles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[oklch(0.65_0.25_25)] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Initial Stage - First Button */}
      <AnimatePresence>
        {stage === "initial" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Button
                onClick={() => setStage("bouquet")}
                size="lg"
                className="relative w-48 h-48 rounded-full text-2xl font-light tracking-wider bg-gradient-to-br from-[oklch(0.55_0.25_25)] via-[oklch(0.65_0.25_25)] to-[oklch(0.50_0.22_20)] text-white hover:shadow-[0_0_60px_oklch(0.65_0.25_25_/_0.8)] transition-all duration-500 border-4 border-[oklch(0.65_0.25_25)]/40"
              >
                <span className="relative z-10">Click Me</span>
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[oklch(0.65_0.25_25)]/0 via-[oklch(0.75_0.25_25)]/50 to-[oklch(0.65_0.25_25)]/0"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bouquet Stage */}
      <AnimatePresence>
        {stage === "bouquet" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center"
            onAnimationComplete={() => {
              setTimeout(() => setStage("photos"), 5000)
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{
                filter: "drop-shadow(0 0 40px oklch(0.65 0.25 25 / 0.6))",
              }}
            >
              <source src="https://blobs.vusercontent.net/blob/rose3-Hs3fKYPzqtDXWmGvgrUC1bcSzW1Pab.mp4" type="video/mp4" />
            </video>

            {/* Sparkles overlay on video */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(25)].map((_, i) => (
                <motion.div
                  key={`video-sparkle-${i}`}
                  className="absolute w-2 h-2 bg-[oklch(0.75_0.25_25)] rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 2, 0],
                  }}
                  transition={{
                    delay: 1 + i * 0.1,
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 2,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {stage === "photos" && <PhotoSequence onComplete={() => setStage("certificate")} />}
      </AnimatePresence>

      {/* Certificate Stage */}
      <AnimatePresence>
        {stage === "certificate" && (
          <>
            <CertificateAnimation />
            <FeathersAnimation />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function PhotoSequence({ onComplete }: { onComplete: () => void }) {
  const [photoStage, setPhotoStage] = useState<"photo1" | "text" | "photo2" | "button">("photo1")

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {/* First Photo */}
      <AnimatePresence>
        {photoStage === "photo1" && (
          <motion.img
            src="/childhood-photo.png"
            alt="Childhood"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1 }}
            className="w-auto h-[70vh] object-contain rounded-2xl shadow-2xl"
            onAnimationComplete={() => {
              setTimeout(() => setPhotoStage("text"), 2000)
            }}
            style={{
              filter: "drop-shadow(0 20px 60px oklch(0.65 0.25 25 / 0.5))",
            }}
          />
        )}
      </AnimatePresence>

      {/* Text */}
      <AnimatePresence>
        {photoStage === "text" && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
            onAnimationComplete={() => {
              setTimeout(() => setPhotoStage("photo2"), 2500)
            }}
          >
            <h2
              className="text-5xl md:text-7xl font-bold text-white text-center px-8"
              style={{
                textShadow: "0 0 40px oklch(0.65 0.25 25 / 0.8), 0 0 80px oklch(0.65 0.25 25 / 0.4)",
              }}
            >
              from this to this🥹
              <br />u r getting older😍😘😘😘😘😘😘😘
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Second Photo */}
      <AnimatePresence>
        {photoStage === "photo2" && (
          <motion.img
            src="/current-photo.png"
            alt="Current"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1 }}
            className="w-auto h-[70vh] object-contain rounded-2xl shadow-2xl"
            onAnimationComplete={() => {
              setTimeout(() => setPhotoStage("button"), 2000)
            }}
            style={{
              filter: "drop-shadow(0 20px 60px oklch(0.65 0.25 25 / 0.5))",
            }}
          />
        )}
      </AnimatePresence>

      {/* Button to Certificate */}
      <AnimatePresence>
        {photoStage === "button" && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Button
              onClick={onComplete}
              size="lg"
              className="relative w-48 h-48 rounded-full text-2xl font-light tracking-wider bg-gradient-to-br from-[oklch(0.55_0.25_25)] via-[oklch(0.65_0.25_25)] to-[oklch(0.50_0.22_20)] text-white hover:shadow-[0_0_60px_oklch(0.65_0.25_25_/_0.8)] transition-all duration-500 border-4 border-[oklch(0.65_0.25_25)]/40"
            >
              <span className="relative z-10">Click Me</span>
              <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-[oklch(0.75_0.25_25)] animate-pulse" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function CertificateAnimation() {
  const message = "u signed stuck with me forever ur sis"
  const [displayedText, setDisplayedText] = useState("")

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      onAnimationComplete={() => {
        let index = 0
        const interval = setInterval(() => {
          if (index <= message.length) {
            setDisplayedText(message.slice(0, index))
            index++
          } else {
            clearInterval(interval)
          }
        }, 100)
      }}
    >
      <motion.div
        className="relative"
        animate={{
          filter: [
            "drop-shadow(0 10px 40px oklch(0.55 0.25 25 / 0.4))",
            "drop-shadow(0 10px 60px oklch(0.65_0.25_25 / 0.6))",
            "drop-shadow(0 10px 40px oklch(0.55_0.25_25 / 0.4))",
          ],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        {/* Top scroll roll */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute -top-6 left-0 right-0 h-12 bg-gradient-to-b from-[oklch(0.75_0.08_50)] via-[oklch(0.70_0.08_45)] to-[oklch(0.68_0.08_45)] rounded-t-3xl border-4 border-[oklch(0.50_0.06_40)] shadow-lg"
          style={{
            transformOrigin: "top",
          }}
        >
          <div className="absolute inset-x-4 top-2 h-2 bg-gradient-to-r from-transparent via-[oklch(0.60_0.06_40)] to-transparent rounded-full" />
          <div className="absolute inset-x-4 top-4 h-1 bg-gradient-to-r from-transparent via-[oklch(0.55_0.06_40)] to-transparent rounded-full" />
        </motion.div>

        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="relative w-[700px] h-[500px] border-x-4 border-[oklch(0.50_0.06_40)] overflow-hidden"
          style={{
            transformOrigin: "top",
            backgroundImage: "url('/old-paper.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Decorative corner flourishes */}
          {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((position, i) => (
            <motion.div
              key={i}
              className={`absolute ${position}`}
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: i * 90 }}
              transition={{ delay: 1.5 + i * 0.1 }}
            >
              <svg width="30" height="30" viewBox="0 0 40 40">
                <path
                  d="M5,5 Q15,5 20,10 Q15,15 5,15 M5,5 Q5,15 10,20 Q15,15 15,5"
                  fill="none"
                  stroke="oklch(0.55_0.25_25)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute right-8 top-1/2 -translate-y-1/2 w-[350px]"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <Sparkles className="w-12 h-12 text-[oklch(0.55_0.25_25)]" />
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                  <Sparkles className="w-12 h-12 text-[oklch(0.65_0.25_25)] opacity-50" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -left-8 top-0"
              animate={{
                y: [0, 200],
                x: [0, 20, -10, 30, 0],
              }}
              transition={{
                delay: 2.2,
                duration: message.length * 0.1,
                ease: "linear",
              }}
            >
              <motion.svg
                width="40"
                height="80"
                viewBox="0 0 30 60"
                className="opacity-90"
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                style={{
                  filter: "drop-shadow(0 0 12px oklch(0.82 0.18 80 / 0.7))",
                }}
              >
                <path
                  d="M15 0 Q10 20 8 30 Q7 40 10 50 L15 60 L20 50 Q23 40 22 30 Q20 20 15 0"
                  fill="url(#writingFeatherGradient)"
                  stroke="oklch(0.78_0.15_75)"
                  strokeWidth="1"
                />
                {[10, 20, 30, 40].map((y) => (
                  <line
                    key={y}
                    x1="15"
                    y1={y}
                    x2={y < 30 ? "5" : "25"}
                    y2={y + 5}
                    stroke="oklch(0.78_0.15_75 / 0.8)"
                    strokeWidth="1"
                  />
                ))}
                <defs>
                  <linearGradient id="writingFeatherGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.88 0.10 60)" />
                    <stop offset="50%" stopColor="oklch(0.82 0.18 80)" />
                    <stop offset="100%" stopColor="oklch(0.78 0.15 75)" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="text-3xl md:text-4xl font-serif italic text-[oklch(0.25_0.03_280)] leading-relaxed text-center text-balance"
              style={{
                fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
                textShadow: "0 2px 4px oklch(0.55 0.25 25 / 0.3)",
                letterSpacing: "0.02em",
              }}
            >
              {displayedText}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 2.2 + message.length * 0.1, duration: 1 }}
              className="h-1 w-48 mt-6 mx-auto bg-gradient-to-r from-transparent via-[oklch(0.55_0.25_25)] to-transparent rounded-full"
            />
          </motion.div>

          {/* Floating sparkles around certificate */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`cert-sparkle-${i}`}
              className="absolute w-3 h-3 bg-[oklch(0.65_0.25_25)] rounded-full"
              style={{
                left: `${5 + Math.random() * 90}%`,
                top: `${5 + Math.random() * 90}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 2, 0],
                y: [0, -40, 0],
              }}
              transition={{
                delay: 2.5 + i * 0.15,
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 1.5,
              }}
            />
          ))}
        </motion.div>

        {/* Bottom scroll roll */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute -bottom-6 left-0 right-0 h-12 bg-gradient-to-t from-[oklch(0.75_0.08_50)] via-[oklch(0.70_0.08_45)] to-[oklch(0.68_0.08_45)] rounded-b-3xl border-4 border-[oklch(0.50_0.06_40)] shadow-lg"
          style={{
            transformOrigin: "bottom",
          }}
        >
          <div className="absolute inset-x-4 bottom-2 h-2 bg-gradient-to-r from-transparent via-[oklch(0.60_0.06_40)] to-transparent rounded-full" />
          <div className="absolute inset-x-4 bottom-4 h-1 bg-gradient-to-r from-transparent via-[oklch(0.55_0.06_40)] to-transparent rounded-full" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function FeathersAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`feather-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-100px",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(i) * 100],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            delay: 1 + i * 0.3,
            duration: 8 + Math.random() * 4,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          <FeatherSVG />
        </motion.div>
      ))}
    </div>
  )
}

function FeatherSVG() {
  return (
    <svg
      width="30"
      height="60"
      viewBox="0 0 30 60"
      className="opacity-70"
      style={{
        filter: "drop-shadow(0 0 8px oklch(0.82 0.18 80 / 0.5))",
      }}
    >
      <path
        d="M15 0 Q10 20 8 30 Q7 40 10 50 L15 60 L20 50 Q23 40 22 30 Q20 20 15 0"
        fill="url(#featherGradient)"
        stroke="oklch(0.78_0.15_75)"
        strokeWidth="0.5"
      />
      {[10, 20, 30, 40].map((y) => (
        <line
          key={y}
          x1="15"
          y1={y}
          x2={y < 30 ? "5" : "25"}
          y2={y + 5}
          stroke="oklch(0.78_0.15_75 / 0.6)"
          strokeWidth="0.5"
        />
      ))}
      <defs>
        <linearGradient id="featherGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.88 0.10 60 / 0.8)" />
          <stop offset="50%" stopColor="oklch(0.82 0.18 80 / 0.9)" />
          <stop offset="100%" stopColor="oklch(0.78 0.15 75 / 0.7)" />
        </linearGradient>
      </defs>
    </svg>
  )
}
