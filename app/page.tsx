"use client"

import { Twitter, Send, Zap, Video, Gamepad2, Trophy, Gift, Dice1, Handshake, Crown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FAQSection } from "@/components/faq-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { PresaleCalculator } from "@/components/presale-calculator"
import { SiDiscord, SiTelegram } from "react-icons/si";

import Image from "next/image"
import { useState } from "react";
import { AppKitConnectButton } from "@reown/appkit/react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white relative overflow-hidden">
      {/* Warning Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white text-center py-2 text-sm relative z-30">
        <strong>Please Note:</strong> G6 Casino is an independent gaming and crypto project and is not affiliated with
        Rockstar Games, Take-Two Interactive, or the official Grand Theft Auto franchise.
      </div>

      {/* Hero Background Section - Only for Header, Hero, and Presale */}
      <div
        className="relative"
        style={{
          backgroundImage: `url('/images/hero-bg.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh", // Ensure full image is visible
        }}
      >
        {/* Floating Blue Dots - Only in hero section */}
        <div className="absolute top-20 left-20 w-3 h-3 bg-blue-500 rounded-full animate-pulse z-20" />
        <div className="absolute top-40 right-32 w-2 h-2 bg-blue-400 rounded-full animate-pulse z-20" />
        <div className="absolute bottom-40 left-16 w-4 h-4 bg-blue-500 rounded-full animate-pulse z-20" />
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse z-20" />
        <div className="absolute top-60 left-1/3 w-2 h-2 bg-blue-500 rounded-full animate-pulse z-20" />
        <div className="absolute top-80 right-1/4 w-3 h-3 bg-blue-400 rounded-full animate-pulse z-20" />

        {/* Navigation */}
        <nav className="flex items-center justify-between px-4 sm:px-6 py-4 relative z-30 bg-black/20 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <span className="text-lg sm:text-xl font-bold text-white drop-shadow-lg">G6</span>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-lg">
              CASINO
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#presale" className="hover:text-pink-400 transition-colors text-white drop-shadow-md">
              Presale
            </a>
            <a href="#about" className="hover:text-pink-400 transition-colors text-white drop-shadow-md">
              About
            </a>
             <a href="#tokenomics" className="hover:text-pink-400 transition-colors text-white drop-shadow-md">
              Tokenomics
            </a>
            <a href="#roadmap" className="hover:text-pink-400 transition-colors text-white drop-shadow-md">
              Roadmap
            </a>
            <a href="#faqs" className="hover:text-pink-400 transition-colors text-white drop-shadow-md">
              FAQs
            </a>

            <Select defaultValue="en">
              <SelectTrigger className="w-32 bg-black/30 backdrop-blur-sm border-gray-600 text-white">
                <div className="flex items-center space-x-2">
                  <span className="text-xs">🇺🇸</span>
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>

            {/* <Button >
              Buy G6C
            </Button> */}
            <appkit-button/>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-gray-600/30 lg:hidden z-40">
              <div className="flex flex-col space-y-4 p-6">
                <a href="#presale" className="hover:text-pink-400 transition-colors text-white text-lg">
                  Presale
                </a>
                <a href="#about" className="hover:text-pink-400 transition-colors text-white text-lg">
                  About
                </a>
                <a href="#tokenomics" className="hover:text-pink-400 transition-colors text-white text-lg">
                  Tokenomics
                </a>
                <a href="#roadmap" className="hover:text-pink-400 transition-colors text-white text-lg">
                  Roadmap
                </a>
                <a href="#faqs" className="hover:text-pink-400 transition-colors text-white text-lg">
                  FAQs
                </a>
                <div className="pt-4 border-t border-gray-600/30">
                    <appkit-button/>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section className="text-center px-6 relative z-20 py-16">
          <div className="flex justify-center space-x-6 mb-8">
                <a
                  href="https://twitter.com/@CasinoG649047"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Twitter className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
              </a>
              <a
                href="https://discord.gg/aMWBhm9qv9"
                target="_blank"
                rel="noopener noreferrer"
                title="Join our Discord"
                className="inline-flex items-center space-x-2 hover:text-purple-500 transition-colors"
              >
                <SiDiscord className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
              </a>
              <a
                href="https://t.me/+27oJirC4Ipw5MWYx"
                target="_blank"
                rel="noopener noreferrer"
                title="Join our Telegram"
                className="inline-flex items-center space-x-2 hover:text-blue-500 transition-colors"
              >
                <SiTelegram className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
              </a>
              <Zap className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-6 sm:mb-8">
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl">
              G6 Casino
            </span>
          </h1>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 max-w-4xl mx-auto leading-tight text-white drop-shadow-lg">
            The Official Coin of the Underground Gaming World
          </h2>

          <p className="text-lg text-white max-w-4xl mx-auto mb-12 leading-relaxed drop-shadow-md bg-black/40 backdrop-blur-sm rounded-lg p-6">
            Welcome to G6 Casino, a groundbreaking fusion of blockchain technology, online gaming, and the raw, chaotic
            energy of a GTA-inspired metaverse. At the heart of this virtual underworld lies $G6C, the official token
            that fuels every wager, jackpot, and backroom deal across the G6 Casino ecosystem. This is not your typical
            crypto project — this is a fully immersive multiplayer experience where the lines between gambling, gaming,
            and digital finance blur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="https://drive.google.com/file/d/1feFOwbK1cteHCBVcdWwIALLrfOQYGJqx/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
              >
            <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 px-10 py-4 rounded-lg font-semibold text-lg shadow-2xl">
              📄 Whitepaper
            </Button>
            </a>
          <Button
            asChild
            variant="outline"
            className="border-2 border-white/80 hover:border-pink-500 px-10 py-4 rounded-lg font-semibold text-lg bg-black/30 backdrop-blur-sm text-white hover:text-pink-400 shadow-2xl flex items-center space-x-3"
          >
            <a
              href="https://discord.gg/aMWBhm9qv9"
              target="_blank"
              rel="noopener noreferrer"
            >              
            <span>Join Discord</span>
            </a>
          </Button>

          </div>
        </section>

        {/* Presale Section - Still within the same background */}
        <section id="presale" className="py-8 sm:py-16 px-4 sm:px-6 relative z-20">
          <div className="max-w-md mx-auto">
            <div className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-pink-500/40 rounded-2xl p-6 sm:p-8 text-center shadow-2xl">
              {/* <div className="text-xs sm:text-sm text-gray-200 mb-4 drop-shadow-md">
                Audited | 100% Secure & Verified By CertiK
              </div> */}

              {/* <h3 className="text-xl sm:text-2xl font-bold mb-2">
                <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
                  G6 Casino
                </span>
              </h3>
              <div className="text-yellow-500 text-lg sm:text-xl font-bold mb-6 drop-shadow-md">$G6C</div> */}

              {/* <h4 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 drop-shadow-lg">Buy G6C</h4> */}

              {/* Presale Progress Bar */}
              {/* <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-200 mb-2 drop-shadow-md">
                  <span>Soft Cap: 1 ETH</span>
                  <span>Hard Cap: 11,000 ETH</span>
                </div>
                <div className="w-full bg-gray-700/70 rounded-full h-3 mb-2 backdrop-blur-sm">
                  <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-3 rounded-full w-[15%] relative shadow-lg">
                    <div className="absolute right-0 top-0 h-full w-1 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-200 drop-shadow-md">
                  <span className="text-pink-400 font-semibold">1,650 ETH</span> raised of 11,000 ETH
                </div>
              </div> */}

              {/* Tokens Available */}
              <div className="mb-6 p-4 bg-gray-800/60 backdrop-blur-sm rounded-lg border border-gray-600/40 shadow-lg">
                <div className="text-sm text-gray-300 mb-1 drop-shadow-md">Tokens Available</div>
              <div className="text-xl font-bold text-white drop-shadow-md">5,000,000,000 G6C</div>
              </div>

              {/* Presale Calculator Component */}
              <PresaleCalculator />

              {/* Additional Info */}
              <div className="text-center space-y-2 mt-6">
                {/* <div className="text-sm text-gray-200 drop-shadow-md">Presale Live Now</div> */}
                <div className="text-sm text-yellow-500 drop-shadow-md">7% Transaction Tax | 2% Holder Rewards</div>
                <div className="text-xs text-gray-300 drop-shadow-md">Minimum purchase: 20 USD</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Rest of the website with normal background */}
      <div className="bg-[#1a1a2e] relative">
        {/* Grid Pattern Background for rest of site */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Casino Games Showcase Section */}
        <section className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-bold text-center mb-4">
              <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">CASINO</span>{" "}
              <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                GAMES
              </span>
            </h2>
            <p className="text-center text-gray-300 text-lg mb-16 max-w-3xl mx-auto">
              Experience the thrill of authentic casino gaming with $G6C tokens. Our professional dealers are ready to
              welcome you to the tables.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Blackjack */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="relative h-80 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src="/images/blackjack-dealer.png"
                    alt="Blackjack Dealer at G6 Casino"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Live Dealer
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Blackjack</h3>
                <p className="text-gray-300 mb-4">
                  Beat the dealer with classic 21. Professional dealers, multiple tables, and side bets available 24/7.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-semibold">Min Bet: 10 G6C</span>
                  <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 px-4 py-2 rounded-lg text-sm">
                    Coming Soon
                  </Button>
                </div>
              </div>

              {/* Roulette */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="relative h-80 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src="/images/roulette-dealer.webp"
                    alt="Roulette Dealer at G6 Casino"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Live Dealer
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Roulette</h3>
                <p className="text-gray-300 mb-4">
                  Spin the wheel of fortune. European and American variants with progressive jackpots and special bets.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-semibold">Min Bet: 5 G6C</span>
                  <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 px-4 py-2 rounded-lg text-sm">
                    Coming Soon
                  </Button>
                </div>
              </div>

              {/* Poker */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="relative h-80 mb-6 rounded-xl overflow-hidden">
                  <Image
                    src="/images/poker-dealer.webp"
                    alt="Poker Dealer at G6 Casino"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Live Dealer
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Three Card Poker</h3>
                <p className="text-gray-300 mb-4">
                  Fast-paced poker action. Play against the dealer with pair plus side bets and progressive jackpots.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-semibold">Min Bet: 15 G6C</span>
                  <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 px-4 py-2 rounded-lg text-sm">
                    Coming Soon
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional Games Info */}
            <div className="mt-12 text-center">
              <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">More Games Coming Soon</h3>
                <p className="text-gray-300 mb-6">
                  Slots, Baccarat, Craps, Crash and exclusive G6 Casino tournaments.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="bg-gradient-to-r from-pink-500/20 to-orange-500/20 border border-pink-500/30 px-4 py-2 rounded-full text-pink-400 text-sm">
                    🎰 Slots
                  </span>
                  <span className="bg-gradient-to-r from-pink-500/20 to-orange-500/20 border border-pink-500/30 px-4 py-2 rounded-full text-pink-400 text-sm">
                    🃏 Baccarat
                  </span>
                  <span className="bg-gradient-to-r from-pink-500/20 to-orange-500/20 border border-pink-500/30 px-4 py-2 rounded-full text-pink-400 text-sm">
                    🎲 Craps
                  </span>
                  <span className="bg-gradient-to-r from-pink-500/20 to-orange-500/20 border border-pink-500/30 px-4 py-2 rounded-full text-pink-400 text-sm">
                    🚀 Crash
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem Section */}
        <section id="about" className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full h-96 relative rounded-2xl overflow-hidden">
                <Image
                  src="/images/casino-dealer.jpeg"
                  alt="Professional Casino Dealer at G6 Casino"
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>
            </div>

            <div>
              <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                  G6 CASINO
                </span>
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  ECOSYSTEM
                </span>
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed">
                G6 Casino offers a persistent open-world experience, where players roam, bet, hustle, and compete for
                riches in a lawless online casino server. Use $G6C to place bets on slots, blackjack, roulette, poker,
                and more. Spend tokens to enter high-stakes events and private gambling tournaments. This
                is a fully immersive multiplayer experience where players don't just bet tokens — they live the game.
              </p>
            </div>
          </div>
        </section>

        {/* Featured In Section */}
        <section className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <h3 className="text-center text-2xl font-semibold mb-12">Featured In</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 mb-16 opacity-60">
            <div className="text-lg font-semibold">Investing.com</div>
            <div className="text-lg font-semibold">BUSINESS INSIDER</div>
            <div className="text-lg font-semibold">⚡ COINTELEGRAPH</div>
            <div className="text-lg font-semibold">📰 BITCOINIST</div>
            <div className="text-lg font-semibold">CoinPedia FINTECH NEWS</div>
            <div className="text-lg font-semibold">BE(in)CRYPTO</div>
            <div className="text-lg font-semibold">🔍 Cryptopolitan</div>
          </div>

<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
  <div>
    <h2 className="text-3xl sm:text-4xl font-bold mb-8">
      <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
        Step Into
      </span>{" "}
      the Wild World of Blockchain Gaming with $G6C
    </h2>

    <div className="space-y-6 text-gray-300">
      <div>
        <span className="text-yellow-500 font-semibold">Immersive GTA-Inspired Metaverse:</span> Explore a living, persistent world where the casino never sleeps.
      </div>
      <div>
        <span className="text-yellow-500 font-semibold">$G6C-Powered Economy:</span> Every wager, jackpot, and deal flows through our Ethereum-based token.
      </div>
      <div>
        <span className="text-yellow-500 font-semibold">Decentralized Gaming:</span> Experience provably fair, blockchain-driven payouts in real time.
      </div>
      <div>
        <span className="text-yellow-500 font-semibold">High-Stakes Action:</span> From poker rooms to underground betting, the thrill is just a click away.
      </div>
      <div>
        <span className="text-yellow-500 font-semibold">Player Ownership:</span> Earn, trade, and tip directly within the game world — you control your winnings.
      </div>
      <div>
        <span className="text-yellow-500 font-semibold">Community-Driven Growth:</span> Tournaments, jackpots, and special events shaped by our player base.
      </div>
    </div>
  </div>

  <div className="relative">
    <div className="w-full h-96 relative rounded-2xl overflow-hidden">
      <Image
        src="/images/casino-vip.jpeg"
        alt="G6 Casino Metaverse Experience"
        fill
        className="object-cover rounded-2xl"
      />
    </div>
  </div>
</div>

        </section>

        {/* Features Section - First Row */}
        <section className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Gamepad2 className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">G6 Gaming</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                Immersive multiplayer casino experience in a GTA-inspired metaverse. Place bets, enter tournaments, and
                compete in high-stakes gambling events.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">G6 Tournaments</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                Community-funded jackpots, seasonal tournaments with token prizes, and PvP challenges with buy-ins and
                massive prize pools.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Gift className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">G6 Rewards</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                Earn passive income just by holding $G6C. 2% of every transaction is redistributed among holders as
                rewards.
              </p>
            </div>
          </div>
        </section>

        {/* Tokenomics Section */}
        <section id="tokenomics" className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-6xl font-bold text-center mb-12">
              <span className="bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent">
                TOKENOMICS
              </span>
            </h2>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Name:</div>
                    <div className="text-white text-xl font-semibold">G6 Casino Coin</div>
                  </div>
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Symbol:</div>
                    <div className="text-white text-xl font-semibold">G6C</div>
                  </div>
                  <div>
                    <div className="text-yellow-500 text-sm mb-1">Total Supply:</div>
                    <div className="text-white text-xl font-semibold">15,000,000,000</div>
                  </div>
                </div>
              </div>

              {/* Presale Info */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-6">
                <div className="text-center">
                  <div className="text-white text-lg font-semibold mb-2">
                    Presale Price: <span className="text-yellow-500">$0.0250 USD per G6C</span>
                  </div>
                  <div className="text-yellow-500 text-sm mb-2">Soft Cap: 1 ETH | Hard Cap: 20,000 ETH</div>
                  <div className="text-yellow-500 text-sm">
                    Transaction Tax: 7% (2% Holder Rewards + 3% Development + 2% Liquidity)
                  </div>
                </div>
              </div>

              {/* Distribution - First Row */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Liquidity:</div>
                    <div className="text-white text-xl font-semibold">35%</div>
                  </div>
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Development:</div>
                    <div className="text-white text-xl font-semibold">20%</div>
                  </div>
                  <div>
                    <div className="text-yellow-500 text-sm mb-1">Ecosystem & Rewards:</div>
                    <div className="text-white text-xl font-semibold">20%</div>
                  </div>
                </div>
              </div>

              {/* Distribution - Second Row */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Marketing:</div>
                    <div className="text-white text-xl font-semibold">10%</div>
                  </div>
                  <div className="border-r border-yellow-500/30 pr-6">
                    <div className="text-yellow-500 text-sm mb-1">Security & Audits:</div>
                    <div className="text-white text-xl font-semibold">10%</div>
                  </div>
                  <div>
                    <div className="text-yellow-500 text-sm mb-1">Team (Locked):</div>
                    <div className="text-white text-xl font-semibold">5%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - Second Row */}
        <section className="py-8 sm:py-16 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Dice1 className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Casino Games</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                Experience slots, blackjack, roulette, poker and more. All games are powered by $G6C with
                provably fair mechanics and instant payouts.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Handshake className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Underground Deals</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                  Trade NFTs, rent VIP rooms, and access custom servers tailored for elite players 
                  and buy exclusive access to parts of the casino world. Experience
                the raw, chaotic energy of the underground.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 relative overflow-hidden">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                  <Crown className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                VIP Access
              </h3>
              <p className="text-gray-300 text-center leading-relaxed">
                Unlock tiers from Bronze to VIP with access to private tournaments and high-stakes events. 
                Promote your brand with ads across the game map, casino intercoms, gas stations, and in-game radio.
              </p>
            </div>
          </div>
        </section>

        {/* 3D Tokenomics Visualization */}
        {/* <section className="py-16 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="hidden lg:block">
              <div className="relative h-96 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute left-0 bottom-20">
                    <div className="relative">
                      <div className="w-40 h-20 bg-gradient-to-r from-pink-500 to-red-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-40 h-20 bg-gradient-to-r from-pink-600 to-red-600 transform -translate-y-5 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                        35%
                      </div>
                      <div className="absolute -top-8 left-0 text-pink-400 text-sm font-semibold">
                        LIQUIDITY
                        <br />
                        (8,750,000,000)
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-32 bottom-16">
                    <div className="relative">
                      <div className="w-32 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-32 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 transform -translate-y-4 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                        20%
                      </div>
                      <div className="absolute -top-8 left-0 text-blue-400 text-sm font-semibold">
                        DEVELOPMENT
                        <br />
                        (5,000,000,000)
                      </div>
                    </div>
                  </div>

                  <div className="absolute right-32 bottom-12">
                    <div className="relative">
                      <div className="w-32 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-32 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 transform -translate-y-4 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                        20%
                      </div>
                      <div className="absolute -bottom-8 left-0 text-cyan-400 text-sm font-semibold">
                        ECOSYSTEM
                        <br />
                        (5,000,000,000)
                      </div>
                    </div>
                  </div>

                  <div className="absolute right-20 bottom-32">
                    <div className="relative">
                      <div className="w-24 h-12 bg-gradient-to-r from-red-500 to-pink-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-24 h-12 bg-gradient-to-r from-red-600 to-pink-600 transform -translate-y-3 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                        10%
                      </div>
                      <div className="absolute -top-8 left-0 text-red-400 text-xs font-semibold">
                        MARKETING
                        <br />
                        (2,500,000,000)
                      </div>
                    </div>
                  </div>

                  <div className="absolute right-0 bottom-20">
                    <div className="relative">
                      <div className="w-24 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-24 h-12 bg-gradient-to-r from-yellow-600 to-orange-600 transform -translate-y-3 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                        10%
                      </div>
                      <div className="absolute -bottom-8 left-0 text-yellow-400 text-xs font-semibold">
                        SECURITY
                        <br />
                        (2,500,000,000)
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-20 bottom-32">
                    <div className="relative">
                      <div className="w-20 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 transform skew-y-12 skew-x-12"></div>
                      <div className="w-20 h-10 bg-gradient-to-r from-orange-600 to-yellow-600 transform -translate-y-2 skew-x-12"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                        5%
                      </div>
                      <div className="absolute -bottom-8 left-0 text-orange-400 text-xs font-semibold">
                        TEAM
                        <br />
                        (1,250,000,000)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          
            <div className="lg:hidden">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-pink-500 to-red-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">35%</div>
                  <div className="text-pink-100 text-sm">Liquidity</div>
                  <div className="text-pink-200 text-xs">(8.75B)</div>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">20%</div>
                  <div className="text-blue-100 text-sm">Development</div>
                  <div className="text-blue-200 text-xs">(5B)</div>
                </div>
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">20%</div>
                  <div className="text-cyan-100 text-sm">Ecosystem</div>
                  <div className="text-cyan-200 text-xs">(5B)</div>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">10%</div>
                  <div className="text-red-100 text-sm">Marketing</div>
                  <div className="text-red-200 text-xs">(2.5B)</div>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">10%</div>
                  <div className="text-yellow-100 text-sm">Security</div>
                  <div className="text-yellow-200 text-xs">(2.5B)</div>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-4 text-center">
                  <div className="text-white font-bold text-2xl mb-1">5%</div>
                  <div className="text-orange-100 text-sm">Team</div>
                  <div className="text-orange-200 text-xs">(1.25B)</div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* Roadmap Section */}
        <div id="roadmap"
          className="relative"
          style={{
            backgroundImage: `url('/images/roadmap-bg.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <RoadmapSection />
        </div>

        {/* FAQ Section */}
        <FAQSection />

        {/* Footer */}
        <footer className="py-8 sm:py-16 px-4 sm:px-6 relative z-10 border-t border-gray-800">
          <div className="max-w-6xl mx-auto">
            {/* Social Icons */}
            <div className="flex justify-center space-x-6 mb-8">
                              <a
                  href="https://twitter.com/@CasinoG649047"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Twitter className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
              </a>
              <a
              href="https://discord.gg/aMWBhm9qv9"
              target="_blank"
              rel="noopener noreferrer"
              title="Join our Discord"
              className="inline-flex items-center space-x-2 hover:text-purple-500 transition-colors"
            >
              <SiDiscord className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
            </a>
              <a
                href="https://t.me/+27oJirC4Ipw5MWYx"
                target="_blank"
                rel="noopener noreferrer"
                title="Join our Telegram"
                className="inline-flex items-center space-x-2 hover:text-blue-500 transition-colors"
              >
                <SiTelegram className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
              </a>
              <Zap className="w-6 h-6 text-yellow-500 drop-shadow-lg" />
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-gray-300">
              <a
                href="https://drive.google.com/file/d/1feFOwbK1cteHCBVcdWwIALLrfOQYGJqx/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                Whitepaper
              </a>
              <a href="#presale" className="hover:text-pink-400 transition-colors">
                Buy G6C
              </a>
              <a href="#roadmap" className="hover:text-pink-400 transition-colors">
                Roadmap
              </a>
            </div>

              {/* Disclaimers */}
              <div className="text-center text-gray-400 text-sm mb-6 max-w-4xl mx-auto space-y-4">
                <p>
                  ✅ <strong>Legal Gambling Disclaimer:</strong> This project operates under applicable gambling laws. Not available where prohibited.
                </p>
                <p>
                  ✅ <strong>Risk Warning:</strong> Cryptocurrency and online gaming involve risk. Do your own research.
                </p>
                <p>
                  <strong>Disclaimer:</strong> Cryptocurrency may be unregulated in your jurisdiction. The value of cryptocurrencies may fluctuate. Profits may be subject to capital gains or other taxes applicable in your jurisdiction.
                </p>
              </div>


            {/* Copyright */}
            <div className="text-center text-gray-400 text-sm">
              <p>2025© G6 Casino | All Rights Reserved</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
