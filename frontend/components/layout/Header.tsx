import React from 'react';
import Link from 'next/link';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Mail, Menu, ChevronDown, Rocket } from 'lucide-react';

const Header = () => {
    return (
        <header className="w-full bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50 supports-backdrop-blur:bg-background/60 custom-header">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo + Branding */}
                    <div className="flex items-center space-x-2">
                        <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Mail className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex flex-col text-xl font-bold text-foreground">
                                <div className="leading-none">
                                    Machchhamodal
                                </div>
                                <div className="px-2 py-0.5 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                                    Ptramean (Newsletter)
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1">
                        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                            <Link href="/">Home</Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-muted-foreground hover:text-foreground data-[state=open]:text-foreground">
                                    Features
                                    <ChevronDown className="ml-1 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48">
                                <DropdownMenuItem asChild>
                                    <Link href="/freebie-builder" className="cursor-pointer">
                                        Freebie Builder
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/shop-pages" className="cursor-pointer">
                                        Shop Pages
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/newsletters" className="cursor-pointer">
                                        Newsletters
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/analytics" className="cursor-pointer">
                                        Analytics
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                            <Link href="/pricing">Pricing</Link>
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-muted-foreground hover:text-foreground data-[state=open]:text-foreground">
                                    Resources
                                    <ChevronDown className="ml-1 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48">
                                <DropdownMenuItem asChild>
                                    <Link href="/docs" className="cursor-pointer">
                                        Documentation
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/constitution" className="cursor-pointer">
                                        Constitution
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/specs" className="cursor-pointer">
                                        SpecKits
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/api" className="cursor-pointer">
                                        API Reference
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </nav>

                    {/* Desktop Authentication */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                            <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                            <Link href="/register">
                                <Rocket className="w-4 h-4 mr-2" />
                                Start Building
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Navigation */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <div className="flex flex-col space-y-6 mt-8">
                                {/* Mobile Logo */}
                                <div className="flex items-center space-x-2 pb-4 border-b">
                                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="text-xl font-bold">Machchhamodal</span>
                                </div>

                                {/* Mobile Navigation Links */}
                                <div className="space-y-4">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                                        Features
                                    </h3>
                                    <div className="space-y-2">
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/freebie-builder">Freebie Builder</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/shop-pages">Shop Pages</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/newsletters">Newsletters</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/analytics">Analytics</Link>
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Button asChild variant="ghost" className="w-full justify-start">
                                        <Link href="/pricing">Pricing</Link>
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                                        Resources
                                    </h3>
                                    <div className="space-y-2">
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/docs">Documentation</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/constitution">Constitution</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/specs">SpecKits</Link>
                                        </Button>
                                        <Button asChild variant="ghost" className="w-full justify-start">
                                            <Link href="/api">API Reference</Link>
                                        </Button>
                                    </div>
                                </div>

                                {/* Mobile Authentication */}
                                <div className="space-y-3 pt-4 border-t">
                                    <Button asChild variant="outline" className="w-full">
                                        <Link href="/login">Login</Link>
                                    </Button>
                                    <Button asChild className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                        <Link href="/register">
                                            <Rocket className="w-4 h-4 mr-2" />
                                            Start Building
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};

export default Header;