import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Card,
    CardContent,
} from '@/components/ui/card';
import {
    Mail,
    Github,
    Twitter,
    Linkedin,
    ArrowRight,
    Shield,
    Zap,
    Users,
    FileText
} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full bg-background border-t custom-footer">
            {/* Newsletter Subscription */}
            <section className="border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <Card className="bg-gradient-to-r from-primary/5 to-purple-600/5 border-primary/20">
                        <CardContent className="p-8">
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-foreground mb-2">
                                        Stay Updated
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Get the latest updates on new features, best practices, and audience growth strategies.
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <Input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1"
                                    />
                                    <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                        Subscribe
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-4 hover:opacity-80 transition-opacity">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Mail className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-foreground">Machchhamodal</span>
                        </Link>
                        <p className="text-muted-foreground mb-6 max-w-md">
                            Turning subscribers into loyal audiences with modern newsletters, lead magnets,
                            and SEO-optimized public shops—powered by real-time insights.
                        </p>
                        <div className="flex space-x-4">
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="https://twitter.com" aria-label="Twitter">
                                    <Twitter className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="https://github.com" aria-label="GitHub">
                                    <Github className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="https://linkedin.com" aria-label="LinkedIn">
                                    <Linkedin className="h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Platform */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-foreground">Platform</h3>
                        <ul className="space-y-3">
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/freebie-builder" className="flex items-center">
                                        <Zap className="h-4 w-4 mr-2" />
                                        Freebie Builder
                                    </Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/shop-pages">
                                        <FileText className="h-4 w-4 mr-2" />
                                        Shop Pages
                                    </Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/newsletters">
                                        <Mail className="h-4 w-4 mr-2" />
                                        Newsletters
                                    </Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/analytics">
                                        <Users className="h-4 w-4 mr-2" />
                                        Analytics
                                    </Link>
                                </Button>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-foreground">Company</h3>
                        <ul className="space-y-3">
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/about">About</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/constitution">Constitution</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/careers">Careers</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/contact">Contact</Link>
                                </Button>
                            </li>
                        </ul>
                    </div>

                    {/* Developers */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-foreground">Developers</h3>
                        <ul className="space-y-3">
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/docs">Documentation</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/api">API Reference</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/specs">SpecKits</Link>
                                </Button>
                            </li>
                            <li>
                                <Button asChild variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground">
                                    <Link href="/security">
                                        <Shield className="h-4 w-4 mr-2" />
                                        Security
                                    </Link>
                                </Button>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-center md:text-left">
                            <p className="text-sm text-muted-foreground">
                                Built with{' '}
                                <span className="font-mono text-foreground">TypeScript Strict</span>,{' '}
                                <span className="font-mono text-foreground">Argon2</span>, and modern security practices.
                            </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                                <Link href="/privacy">Privacy</Link>
                            </Button>
                            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                                <Link href="/terms">Terms</Link>
                            </Button>
                            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                                <Link href="/cookies">Cookies</Link>
                            </Button>
                            <Button asChild variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                                <Link href="/compliance">Compliance</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="text-center mt-4">
                        <p className="text-sm text-muted-foreground">
                            &copy; {new Date().getFullYear()} Machchhamodal Ptramean. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;