"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type FAQItem = {
  question: string
  answer: React.ReactNode
}

const faqData: FAQItem[] = [
  {
    question: "What is G6 Casino?",
    answer: (
      <div className="space-y-2">
        <p>
          G6 Casino is a decentralized, online gaming world that blends casino gameplay, blockchain technology, and a
          GTA-style metaverse. At its core is <strong>$G6C (G6Casino Token)</strong>, the native cryptocurrency powering
          every wager, jackpot, NFT purchase, and transaction within the G6 Casino ecosystem.
        </p>
        <p>
          This is far more than a typical gambling site — it’s a fully immersive multiplayer experience where the lines
          between gaming, gambling, and crypto finance blur. Players can explore a persistent open-world city, enter
          casino buildings, and engage in a variety of activities, including:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Play blackjack, roulette, slots, poker, and place sports bets</li>
          <li>Participate in tournaments with crypto buy-ins and rewards</li>
          <li>Purchase and own NFT-based in-game assets like casino properties, character skins, and vehicles</li>
          <li>Socialize and interact with other players via voice chat, emotes, and group games</li>
          <li>Connect crypto wallets to gamble, earn, or trade assets within the ecosystem</li>
        </ul>
        <p>
          G6 Casino merges entertainment with blockchain innovation, offering a “play-to-earn” and “hold-to-profit” model
          where users can both enjoy immersive gameplay and benefit financially from the platform’s growth.
        </p>
      </div>
    ),
  },
  {
    question: "What games can I play with G6C tokens?",
    answer: (
      <div className="space-y-2">
        <p>G6 Casino offers a wide variety of gambling games powered by $G6C tokens:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Slots with progressive jackpots</li>
          <li>Blackjack and poker tables</li>
          <li>Roulette (American and European)</li>
          <li>Sports betting in future</li>
          <li>High-stakes tournament events</li>
          <li>Private gambling rooms for VIP players</li>
        </ul>
        <p>
          All games feature provably fair mechanics and instant payouts in $G6C tokens. You can also participate in
          community-funded jackpots and seasonal tournaments.
        </p>
      </div>
    ),
  },
  {
    question: "How can I start playing at G6 Casino?",
    answer: (
      <div className="space-y-2">
        <p>Getting started with G6 Casino is simple:</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Purchase $G6C tokens during our presale at $0.009 per token</li>
          <li>Set up a compatible Ethereum wallet (MetaMask recommended)</li>
          <li>Wait for the G6 Casino server launch (Q3 2026)</li>
          <li>Connect your wallet to verify your $G6C holdings</li>
          <li>Enter the casino world and start gambling!</li>
        </ol>
        <p>
          Access to the casino server is gated by $G6C wallet verification, ensuring only token holders can participate
          in the underground gaming experience.
        </p>
      </div>
    ),
  },
  // {
  //   question: "What is G6C Token?",
  //   answer: (
  //     <div className="space-y-2">
  //       <p>$G6C is the native utility token of the G6 Casino ecosystem with multiple functions:</p>
  //       <ul className="list-disc pl-5 space-y-1">
  //         <li>In-game currency for all casino games and betting</li>
  //         <li>Entry fees for high-stakes tournaments and private events</li>
  //         <li>Tipping dealers, hiring muscle, and bribing NPCs</li>
  //         <li>Unlocking VIP tiers and exclusive casino areas</li>
  //         <li>Passive income through 2% holder rewards on every transaction</li>
  //       </ul>
  //       <p>
  //         $G6C has a total supply of 25 billion tokens with a 7% transaction tax that funds development, liquidity, and
  //         holder rewards.
  //       </p>
  //     </div>
  //   ),
  // },
  {
    question: "How do I earn rewards with G6C?",
    answer: (
      <div className="space-y-2">
        <p>There are multiple ways to earn with $G6C tokens:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Hold tokens and earn 2% of every transaction as passive rewards</li>
          <li>Win big at casino games and tournaments</li>
          <li>Participate in community jackpots and prize pools</li>
          <li>Daily login streak bonuses and loyalty rewards</li>
          <li>Referral bonuses when friends join the casino</li>
        </ul>
        <p>
          The tokenomics are designed to reward long-term holders while providing exciting gameplay opportunities for
          active participants.
        </p>
      </div>
    ),
  },
  // {
  //   question: "What advertising opportunities are available in G6 Casino?",
  //   answer: (
  //     <div className="space-y-2">
  //       <p>G6 Casino offers immersive paid advertising options within the metaverse:</p>
  //       <ul className="list-disc pl-5 space-y-1">
  //         <li>Billboards and posters across the in-game map</li>
  //         <li>Announcements over casino intercom systems</li>
  //         <li>Gas station intercom advertisements</li>
  //         <li>In-game radio station commercials</li>
  //         <li>Branded content in custom servers and VIP areas</li>
  //       </ul>
  //       <p>
  //         These placements allow brands to engage directly with players in high-traffic, interactive environments.
  //       </p>
  //     </div>
  //   ),
  // },
  {
    question: "How can I contact the G6 Casino team?",
    answer: (
      <div className="space-y-2">
        <p>You can reach the G6 Casino team through our official channels:</p>
        <ul className="list-disc pl-5 space-y-1">
        <li>
          <a href="https://twitter.com/CasinoG649047" target="_blank" rel="noopener noreferrer">
            Twitter: @CasinoG649047
          </a>
        </li>
        <li>
          <a href="https://discord.gg/aMWBhm9qv9" target="_blank" rel="noopener noreferrer">
            Join us on Discord
          </a>
        </li>
        </ul>
        <p className="text-yellow-500 font-semibold">
          Important: Always verify you're communicating through official G6 Casino channels. We will never ask for your
          private keys or seed phrases.
        </p>
      </div>
    ),
  },

  {
  question: "How do I join a giveaway at G6 Casino?",
  answer: (
    <div className="space-y-2">
      <p>To participate in a G6 Casino giveaway, follow these steps:</p>
      <ol className="list-decimal pl-5 space-y-1">
        <li>Ensure you're holding the correct tier role: <strong>GOLD</strong>, <strong>PLATINUM</strong>, or <strong>DIAMOND</strong>.</li>
        <li>Navigate to the corresponding giveaway channel:
          <ul className="list-disc pl-5">
            <li><code>#gold-giveaways</code></li>
            <li><code>#platinum-level-giveaways</code></li>
            <li><code>#diamond-giveaways</code></li>
          </ul>
        </li>
        <li>Follow the specific entry instructions provided (usually reacting to a message or replying to a poll).</li>
        <li>Winners will be announced via pinned messages or direct tag notifications in the giveaway channel.</li>
      </ol>

      <div className="pt-2 space-y-2">
        <p className="font-semibold text-yellow-400">Reward Tiers:</p>
        <ul className="list-disc pl-5">
          <li>
            <strong>GOLD Members:</strong> Eligible for tokens, crypto, NFTs, or cash. <br />
            <em>Minimum 50 members required. More members = bigger giveaways, including PLATINUM and DIAMOND tiers.</em>
          </li>
          <li>
            <strong>PLATINUM Members:</strong> Eligible for tokens, crypto, NFTs, cash, or CARS. <br />
            <em>At 10,000 members: 2 winners get $35,000 cars; 300 members get $100 each. Rewards updated monthly.</em>
          </li>
          <li>
            <strong>DIAMOND Members:</strong> Eligible for tokens, crypto, NFTs, cash, or CARS. <br />
            <em>At 10,000 members: 3 winners get $55,000 cars; 270 members get $500 each. Rewards updated monthly.</em>
          </li>
        </ul>
      </div>
    </div>
  ),
  },
  {
  question: "What Are the Discord Tier Levels & How Do I Join?",
  answer: (
    <div className="space-y-2">
      <p>G6Casino offers multiple Discord tier levels, each providing access to exclusive content, channels, and rewards.</p>
      <p>Here’s how you can join a tier:</p>
      <ol className="list-decimal pl-5 space-y-1">
        <li>Join the <strong>G6Casino Discord</strong> server.</li>
        <li>Navigate to the <code>︱server-shop</code> channel.</li>
        <li>Purchase your preferred tier (GOLD, PLATINUM, or DIAMOND).</li>
        <li>Your tier role will be assigned instantly, granting immediate access to exclusive channels and giveaways.</li>
      </ol>
      <p className="font-semibold text-green-500">That’s it — no delays, no extra steps. Just buy, unlock, and dive in.</p>
    </div>
  ),
  },

  {
    question: "When will the G6 Casino server launch?",
    answer: (
      <div className="space-y-2">
        <p>The G6 Casino multiplayer server is scheduled to launch in Q3 2026. Here's our roadmap:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Q3 2025: Project reveal and presale launch</li>
          <li>Q4 2025: Smart contract deployment and DEX listing preparation</li>
          <li>Q1 2026: DEX listing and marketing campaigns</li>
          <li>Q2 2026: Server infrastructure development and beta testing</li>
          <li>Q3 2026: Full server launch with all casino features</li>
        </ul>
        <p>
          The server will run on a GTA6-inspired engine with 24/7 gameplay, live dealer tables, and full $G6C
          integration.
        </p>
      </div>
    ),
  },
  {
    question: "Is G6 Casino affiliated with Rockstar Games?",
    answer: (
      <div className="space-y-2">
        <p className="text-yellow-500 font-semibold">
          No, G6 Casino is completely independent and not affiliated with Rockstar Games, Take-Two Interactive, or the
          official Grand Theft Auto franchise.
        </p>
        <p>
          G6 Casino is an original gaming and cryptocurrency project that draws inspiration from the open-world gaming
          genre. We are building our own unique casino experience with blockchain technology and $G6C tokens.
        </p>
        <p>
          All game assets, mechanics, and intellectual property are original creations of the G6 Casino development
          team.
        </p>
      </div>
    ),
  },
  {
  question: "Founder’s Message",
  answer: (
    <div className="space-y-3">
      <p>
        <strong>G6Casino wasn’t built to fit in — it was built to take over.</strong>
      </p>
      <p>
        I created G6Casino because I was tired of watching weak projects get hype and real vision get ignored.
        So I built my own lane — one where gaming meets crypto, where the house isn’t against you — <strong>you are the house</strong>.
      </p>
      <p>
        I built this for the grinders, the risk-takers, and the ones who see opportunity where others see chaos.
        <strong> $G6C</strong> isn’t some hype coin — it’s the bloodline of a fully-loaded underground empire.
        A world where your wallet earns while you play, and every flip, hand, and move carries real weight.
      </p>
      <p>
        I didn’t come here to follow trends. I came to build a world where crypto, chaos, and casino culture collide —
        where the players hold the power, and the token doesn’t just sit… it works.
      </p>
      <p>
        <strong>$G6C</strong> is your access pass to the underground.
        A digital ecosystem made for bold moves, real-time plays, and high-stakes rewards.
        This isn’t fantasy. It’s real risk. Real value. Real ownership.
      </p>
      <p>
        Everything in G6 was designed for momentum.
        No ceilings. No rules. No handouts.
        Just one mission: take over Web3, one bet at a time.
      </p>
      <p>
        If you’re here early, you’re not just an investor —
        you’re part of the foundation.
      </p>
      <p>
        <strong>Play smart. Bet hard. Own everything.</strong>
      </p>
      <p>
        — <em>Founder of G6Casino</em><br />
        <strong>Where the underground runs the table</strong>
      </p>
    </div>
  ),
  } 

];


export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faqs" className="py-16 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-12 text-white">FAQs</h2>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index} className="border-b border-gray-600 pb-4">
              <button
                className="w-full flex items-center justify-between text-left py-4 hover:text-pink-400 transition-colors"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-xl font-medium text-white">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "text-white transition-transform duration-300",
                    openIndex === index ? "transform rotate-180" : "",
                  )}
                />
              </button>
              <div
                id={`faq-answer-${index}`}
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-[1000px] opacity-100 py-4" : "max-h-0 opacity-0",
                )}
              >
                <div className="text-gray-300 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
