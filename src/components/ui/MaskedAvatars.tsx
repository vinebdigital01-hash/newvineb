"use client"
import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface Avatar {
    avatar: string
    name: string
    invert?: boolean
}

export interface MaskedAvatarsProps {
    avatars?: Avatar[]
    size?: number
    border?: number
    column?: number
    movement?: number
    transition?: number
    ltr?: boolean
    ringed?: boolean
    offset?: number
    blurOnRest?: boolean
    className?: string
}

const defaultAvatars: Avatar[] = [
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", name: "Figma" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg", name: "WordPress", invert: true },
    { avatar: "https://cdn.simpleicons.org/shopify/95BF47", name: "Shopify" },
    { avatar: "https://img.icons8.com/color/96/amazon.png", name: "Amazon" },
    { avatar: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/flipkart-icon.svg", name: "Flipkart" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg", name: "Google" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", name: "React" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", name: "MERN" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg", name: "Firebase" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", name: "HTML" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", name: "CSS" },
    { avatar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", name: "JavaScript" },
]

export function MaskedAvatars({
    avatars = defaultAvatars,
    size = 48,
    border = 3,
    column = 28,
    movement = 0.72,
    transition = 0.18,
    ringed = true,
    offset = -3,
    blurOnRest = true,
    className
}: MaskedAvatarsProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    // Optimize derived values with useMemo
    const { dynamicSize, maskImage } = React.useMemo(() => {
        const dynamicSize = `clamp(${size - 20}px, ${size}px, ${size + 30}px)`
        const circle = (border * 2 + size) / 2
        const radX = circle - column - border
        const maskImage = `radial-gradient(${circle}px ${circle}px at ${radX}px 50%, transparent ${circle - 0.5}px, white ${circle}px)`
        return { dynamicSize, maskImage }
    }, [size, border, column])

    const transitionConfig = React.useMemo(() => ({
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
    }), [])

    return (
        <div
            className={cn("relative flex items-center", className)}
            style={{
                gap: `min(6vw, ${size * 0.5}px)`,
                "--size": dynamicSize,
            } as React.CSSProperties}
            role="group"
            aria-label="Animated avatar group"
        >
            <div
                className="relative flex items-center"
                style={{
                    paddingRight: `${Math.max(16, size - column + 8)}px`,
                    paddingTop: "6px",
                    paddingBottom: `${Math.ceil((size - column) * 0.5) + 4}px`,
                }}
            >
                <ul
                    className="m-0 p-0 list-none grid grid-flow-col content-end"
                    style={{
                        height: column,
                        gridAutoColumns: column,
                        transform: `translateX(${(size - column) * 0.5}px)`,
                    }}
                    role="list"
                >
                    {avatars.map((person, index) => {
                        const isHovered = hoveredIndex === index
                        const isPrevHovered = hoveredIndex === index - 1

                        const baseOffset = -size * 1.5
                        const moveOffset = size * movement

                        const maskPosition = isPrevHovered
                            ? `0 ${baseOffset - moveOffset}px`
                            : isHovered
                                ? `0 ${baseOffset + moveOffset}px`
                                : `0 ${baseOffset}px`

                        return (
                            <motion.li
                                key={index}
                                className="relative grid content-end outline-none pointer-events-none will-change-transform"
                                role="listitem"
                                style={{
                                    width: dynamicSize,
                                    aspectRatio: "1/3",
                                    transform: `translate(
                    ${(size - column) * -0.5}px,
                    ${(size - column) * 0.5}px
                  )`,
                                    zIndex: avatars.length - index,
                                }}
                                tabIndex={0}
                                aria-label={`Avatar of ${person.name}`}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                onFocus={() => setHoveredIndex(index)}
                                onBlur={() => setHoveredIndex(null)}
                                onTouchStart={() => setHoveredIndex(index)}
                            >
                                {ringed && (
                                    <div
                                        className="name absolute left-1/2 text-center uppercase font-mono font-normal pointer-events-none text-[10px]"
                                        aria-hidden="true"
                                        style={{
                                            width: size,
                                            height: size,
                                            borderRadius: "50%",
                                            bottom: 0,
                                            transform: `translate(-50%, ${isHovered ? -movement * 100 : 0
                                                }%)`,
                                            transition: `transform ${transition}s ease-out`,
                                        }}
                                    >
                                        {person.name.split("").map((char, i) => (
                                            <span
                                                key={i}
                                                className="absolute will-change-transform"
                                                style={{
                                                    offsetPath: "border-box",
                                                    offsetDistance: `${(offset + i) * 0.8}ch`,
                                                    offsetAnchor: "50% 130%",
                                                    transform: isHovered
                                                        ? "translate(0, 0)"
                                                        : "translate(0, 100%)",
                                                    filter: isHovered
                                                        ? "blur(0px)"
                                                        : blurOnRest
                                                            ? "blur(4px)"
                                                            : "blur(0px)",
                                                    opacity: isHovered ? 1 : 0,
                                                    transition: `transform ${transition}s ease-out, opacity ${transition}s ease-out, filter ${transition}s ease-out`,
                                                }}
                                            >
                                                {char}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="avatar-holder absolute inset-0 grid content-end">
                                    <motion.span
                                        className={cn(
                                            "avatar inline-block w-full aspect-square rounded-full relative overflow-hidden pointer-events-auto border-[2px] border-[#06080F] will-change-transform bg-[#0F1524] shadow-[inset_0_1px_1px_rgba(255,255,255,0.14),0_6px_18px_rgba(0,0,0,0.45)]",
                                            "focus:ring-2 focus:ring-offset-2 focus:ring-[#22D3EE]"
                                        )}
                                        role="img"
                                        aria-label={person.name}
                                        style={{
                                            maskImage: index === 0 ? "none" : maskImage,
                                            WebkitMaskImage: index === 0 ? "none" : maskImage,
                                            maskSize: "100% 400%",
                                            WebkitMaskSize: "100% 400%",
                                            maskRepeat: "no-repeat",
                                        }}
                                        initial={{ opacity: 0, y: "50%", scale: 0.8 }}
                                        animate={{
                                            maskPosition: index === 0 ? "0 0" : maskPosition,
                                            y: isHovered ? -movement * 100 + "%" : "0%",
                                            scale: isHovered ? 1.05 : 1,
                                            opacity:
                                                hoveredIndex !== null && hoveredIndex !== index
                                                    ? 0.7
                                                    : 1,
                                        }}
                                        transition={{
                                            ...transitionConfig,
                                            opacity: { duration: 0.3, delay: hoveredIndex === null ? 1.5 + (index * 0.1) : 0 },
                                            y: { type: "spring", stiffness: 260, damping: 20, delay: hoveredIndex === null ? 1.5 + (index * 0.1) : 0 },
                                            scale: { type: "spring", stiffness: 260, damping: 20, delay: hoveredIndex === null ? 1.5 + (index * 0.1) : 0 }
                                        }}
                                    >
                                        <img
                                            src={person.avatar}
                                            alt={person.name}
                                            width={size}
                                            height={size}
                                            loading="lazy"
                                            decoding="async"
                                            className={cn(
                                                "absolute inset-0 w-full h-full object-contain p-[11px]",
                                                person.invert && "invert brightness-110"
                                            )}
                                        />
                                    </motion.span>
                                </div>

                                {/* Hover/Tap Hit Area */}
                                <div className="absolute bottom-0 w-full aspect-square pointer-events-auto" />
                            </motion.li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}
