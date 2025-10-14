import React from 'react'
import { Download, ShoppingCart, Mail, Users, BarChart3, Shield, CheckCircle, Rocket } from 'lucide-react'

export default function Home() {
    return (
        <main className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-8">
                    {/* Hero Section */}
                    <section className="py-20 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-7xl mx-auto text-center">
                            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                                <Rocket className="w-4 h-4 text-blue-600 mr-2" />
                                <span className="text-sm font-medium text-blue-800">Turn Subscribers Into Loyal Audiences</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                                Build Your Audience <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Smarter</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                                Newsletters, Lead Magnets, Public Shops & Real-time Analytics
                            </p>
                            <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
                                Machchhamodal Ptramean helps creators build loyal audiences with modern newsletters,
                                high-converting lead magnets, and SEO-optimized public shops—all powered by real-time insights.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors shadow-lg hover:shadow-xl">
                                    Create Your First Freebie
                                </button>
                                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
                                    View Demo Shop
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Features Section - Aligned with Project Document */}
                    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
                        <div className="max-w-7xl mx-auto">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                    Everything You Need to Grow Your Audience
                                </h2>
                                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                    Built with modern stack, strong security, and cross-platform reach
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[
                                    {
                                        icon: Download,
                                        title: "Lead Magnet Builder",
                                        description: "Drag-and-drop freebie creator with live preview. Build ebooks, templates, checklists instantly."
                                    },
                                    {
                                        icon: ShoppingCart,
                                        title: "Public Freebie Shops",
                                        description: "SEO-optimized username-based shop pages to showcase and distribute your lead magnets."
                                    },
                                    {
                                        icon: Mail,
                                        title: "Newsletter System",
                                        description: "Rich editor, scheduling, A/B testing, and reliable delivery with Resend integration."
                                    },
                                    {
                                        icon: Users,
                                        title: "Audience Management",
                                        description: "Advanced segmentation, CSV imports, GDPR-compliant consent tracking and analytics."
                                    },
                                    {
                                        icon: BarChart3,
                                        title: "Real-time Analytics",
                                        description: "Live metrics, conversion tracking, cohort analysis, and actionable insights."
                                    },
                                    {
                                        icon: Shield,
                                        title: "Enterprise Security",
                                        description: "Argon2 hashing, JWT tokens, RBAC, and compliance with email regulations."
                                    }
                                ].map((feature, index) => (
                                    <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow border border-gray-100 group">
                                        <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:from-blue-200 group-hover:to-purple-200 transition-colors">
                                            <feature.icon className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                        <p className="text-gray-600">{feature.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Tech Stack Section */}
                    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
                        <div className="max-w-7xl mx-auto text-center">
                            <h3 className="text-lg font-semibold text-gray-600 mb-4">BUILT WITH MODERN TECHNOLOGY</h3>
                            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 font-mono">
                                <span>Next.js 15</span>
                                <span>TypeScript Strict</span>
                                <span>PostgreSQL</span>
                                <span>Prisma ORM</span>
                                <span>Tailwind CSS</span>
                                <span>Kotlin Multiplatform</span>
                                <span>Resend</span>
                                <span>Redis</span>
                            </div>
                        </div>
                    </section>

                    {/* Pricing Section - Updated for Lead Magnet Platform */}
                    <section className="py-20 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-7xl mx-auto">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                    Scale With Your Audience
                                </h2>
                                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                    Start free, grow with your needs. No hidden fees.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                                {/* Creator Plan */}
                                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Creator</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold text-gray-900">$0</span>
                                        <span className="text-gray-600"> /mo</span>
                                    </div>
                                    <ul className="space-y-3 mb-8">
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />1,000 subscribers</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />5 Freebies</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />Basic Analytics</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />1 Public Shop</li>
                                        <li className="flex items-center text-gray-400 line-through"><CheckCircle className="w-5 h-5 text-gray-300 mr-2" />A/B Testing</li>
                                        <li className="flex items-center text-gray-400 line-through"><CheckCircle className="w-5 h-5 text-gray-300 mr-2" />Advanced Segments</li>
                                    </ul>
                                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                                        Start Free
                                    </button>
                                </div>

                                {/* Pro Plan - Featured */}
                                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden transform hover:scale-105 transition-transform duration-300">
                                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                                        Most Popular
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Pro</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold">$29</span>
                                        <span className="text-blue-100"> /mo</span>
                                    </div>
                                    <ul className="space-y-3 mb-8">
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />10,000 subscribers</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />Unlimited Freebies</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />Advanced Analytics</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />3 Public Shops</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />A/B Testing</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-300 mr-2" />Advanced Segments</li>
                                    </ul>
                                    <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                        Choose Pro
                                    </button>
                                </div>

                                {/* Business Plan */}
                                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Business</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold text-gray-900">$99</span>
                                        <span className="text-gray-600"> /mo</span>
                                    </div>
                                    <ul className="space-y-3 mb-8">
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />50,000 subscribers</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />Unlimited Freebies</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />Real-time Analytics</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />10 Public Shops</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />Team Collaboration</li>
                                        <li className="flex items-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" />API Access</li>
                                    </ul>
                                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors">
                                        Choose Business
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                Ready to Build Your Loyal Audience?
                            </h2>
                            <p className="text-xl text-blue-100 mb-8">
                                Join creators who use Machchhamodal to turn subscribers into engaged communities.
                            </p>
                            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl">
                                Create Your Freebie Shop Today
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    )
}
