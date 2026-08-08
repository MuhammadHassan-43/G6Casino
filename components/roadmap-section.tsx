"use client"

import type React from "react"

import { CheckCircle, Circle, Clock, Rocket, Server, Trophy, Users } from "lucide-react"

type RoadmapPhase = {
  quarter: string
  title: string
  status: "completed" | "current" | "upcoming"
  icon: React.ReactNode
  items: string[]
  description: string
}

const roadmapData: RoadmapPhase[] = [
  {
    quarter: "Q4 2025",
    title: "Project Reveal & Community Building",
    status: "current",
    icon: <Users className="w-8 h-8" />,
    description: "Launch phase with community building and presale activation",
    items: [
      "Public reveal of G6 Casino and $G6C token",
      "Website launch with whitepaper and leaderboard",
      "Community-building across Twitter, Discord",
      "Initial influencer and marketing outreach begins",
      "$G6C ERC-20 token presale launches",
      "Reflections and tax mechanics activated",
    ],
  },
  {
    quarter: "Q1 2026",
    title: "Expansion .5",
    status: "upcoming",
    icon: <Rocket className="w-8 h-8" />,
    description: "Smart contract deployment and community growth phase",
    items: [
      "Smart contract deployment and liquidity setup",
      "Community airdrops and promotional campaigns",
      "DEX listing preparation",
      "Security audits and contract verification",
      "Partnership announcements",
      "Beta testing program launch",
    ],
  },
  {
    quarter: "Q2 2026",
    title: "Expansion Phase",
    status: "upcoming",
    icon: <Trophy className="w-8 h-8" />,
    description: "Market expansion and casino economy development",
    items: [
      "DEX listing of $G6C",
      "Marketing and tournament campaign scale-up",
      "Development of casino economy and chip conversion system",
      "Backend integrations for server readiness",
      "Community governance implementation",
      "NFT collection preview release",
    ],
  },
  {
    quarter: "Q3 2026",
    title: "Preparation Server Launch",
    status: "upcoming",
    icon: <Server className="w-8 h-8" />,
    description: "Infrastructure development and security hardening",
    items: [
      "Build out scalable back-end infrastructure to support 24/7 gameplay",
      "Harden server firewall, anti-DDoS protections, and continuous monitoring",
      "Launch penetration testing program in coordination with smart contract audits",
      "Deploy secure game logic containers to isolate gameplay computation",
      "Establish database redundancy and auto-recovery protocols",
      "Deploy pre-launch G6Casino beta version to select community members",
    ],
  },
  {
    quarter: "Q4 2026",
    title: "Server Launch",
    status: "upcoming",
    icon: <CheckCircle className="w-8 h-8" />,
    description: "Full casino server goes live with all features",
    items: [
      "G6 Casino private multiplayer server goes live (GTA6 engine)",
      "Chip system tied to $G6C activated",
      "Live dealer tables and jackpots go live",
      "Access gated by $G6C wallet verification",
      "VIP tiers and loyalty mechanics activated",
      "Community tournaments and events begin",
    ],
  },
]

export function RoadmapSection() {
  return (
    <section className="py-16 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl">
            ROADMAP
          </span>
        </h2>
        <p className="text-center text-white text-lg mb-16 max-w-3xl mx-auto drop-shadow-lg bg-black/40 backdrop-blur-sm rounded-lg p-4">
          Our journey from concept to the ultimate underground gaming experience. Follow our progress as we build the
          future of blockchain-powered casino gaming.
        </p>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-500 via-orange-500 to-yellow-500 rounded-full hidden lg:block"></div>

          <div className="space-y-16">
            {roadmapData.map((phase, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-4 hidden lg:block">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${
                      phase.status === "completed"
                        ? "bg-green-500 border-green-400 text-white"
                        : phase.status === "current"
                          ? "bg-gradient-to-r from-pink-500 to-orange-500 border-pink-400 text-white animate-pulse"
                          : "bg-gray-800 border-gray-600 text-gray-400"
                    }`}
                  >
                    {phase.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`lg:w-5/12 ${index % 2 === 0 ? "lg:ml-auto lg:pl-16" : "lg:mr-auto lg:pr-16"} w-full`}>
                  <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md border border-pink-500/40 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          phase.status === "completed"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : phase.status === "current"
                              ? "bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-pink-400 border border-pink-500/30 animate-pulse"
                              : "bg-gray-700/50 text-gray-400 border border-gray-600/30"
                        }`}
                      >
                        {phase.status === "completed"
                          ? "Completed"
                          : phase.status === "current"
                            ? "In Progress"
                            : "Upcoming"}
                      </span>
                    </div>

                    {/* Mobile Icon */}
                    <div className="lg:hidden mb-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          phase.status === "completed"
                            ? "bg-green-500 text-white"
                            : phase.status === "current"
                              ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white"
                              : "bg-gray-700 text-gray-400"
                        }`}
                      >
                        {phase.icon}
                      </div>
                    </div>

                    {/* Quarter and Title */}
                    <div className="mb-4">
                      <div className="text-yellow-500 font-semibold text-sm mb-1">{phase.quarter}</div>
                      <h3 className="text-2xl font-bold text-white mb-2">{phase.title}</h3>
                      <p className="text-gray-300 text-sm">{phase.description}</p>
                    </div>

                    {/* Milestone Items */}
                    <div className="space-y-3">
                      {phase.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start space-x-3">
                          <div className="mt-1">
                            {phase.status === "completed" ? (
                              <CheckCircle className="w-5 h-5 text-green-400" />
                            ) : phase.status === "current" ? (
                              <Clock className="w-5 h-5 text-orange-400" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-500" />
                            )}
                          </div>
                          <span
                            className={`text-sm ${
                              phase.status === "completed"
                                ? "text-green-300"
                                : phase.status === "current"
                                  ? "text-white"
                                  : "text-gray-400"
                            }`}
                          >
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Progress Bar for Current Phase */}
                    {phase.status === "current" && (
                      <div className="mt-6">
                        <div className="flex justify-between text-sm text-gray-300 mb-2">
                          <span>Progress</span>
                          <span>65%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-gradient-to-r from-pink-500 to-orange-500 h-2 rounded-full w-[65%] animate-pulse"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Plans Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Beyond Launch
            </span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">NFT Integration</h4>
              <p className="text-gray-300 text-sm">
                Launch G6 NFT collections with in-game utility, table perks, and staking benefits.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Community Events</h4>
              <p className="text-gray-300 text-sm">
                Regular tournaments, prediction games, live stream giveaways, and referral programs.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Platform Expansion</h4>
              <p className="text-gray-300 text-sm">
                Mobile app development, additional game modes, and cross-platform compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
