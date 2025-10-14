import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle,
  Rocket,
  Zap,
  Crown,
  Building2,
  Shield,
  Users,
  Mail,
  Download,
  BarChart3,
  Globe,
  Clock,
  Server
} from 'lucide-react';

const PricingPage = () => {
  const plans = [
    {
      id: 'creator',
      name: 'Creator',
      description: 'Perfect for individual creators starting their audience journey',
      price: '$0',
      billing: 'Forever free',
      popular: false,
      featured: false,
      cta: 'Get Started Free',
      href: '/register?plan=creator',
      features: [
        { text: '1,000 subscribers', included: true },
        { text: '5 Freebies', included: true },
        { text: '1 Public Shop', included: true },
        { text: 'Basic Analytics', included: true },
        { text: 'Drag & Drop Builder', included: true },
        { text: 'Email Support', included: true },
        { text: 'A/B Testing', included: false },
        { text: 'Advanced Segments', included: false },
        { text: 'API Access', included: false },
        { text: 'Team Members', included: false },
      ],
      icon: Rocket,
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'For growing creators who need advanced features and scaling',
      price: '$29',
      billing: 'per month',
      popular: true,
      featured: true,
      cta: 'Start Pro Trial',
      href: '/register?plan=pro',
      features: [
        { text: '10,000 subscribers', included: true },
        { text: 'Unlimited Freebies', included: true },
        { text: '3 Public Shops', included: true },
        { text: 'Advanced Analytics', included: true },
        { text: 'A/B Testing', included: true },
        { text: 'Advanced Segments', included: true },
        { text: 'Priority Support', included: true },
        { text: 'Custom Domains', included: true },
        { text: 'Basic API Access', included: true },
        { text: '3 Team Members', included: true },
      ],
      icon: Crown,
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 'business',
      name: 'Business',
      description: 'For established businesses and agencies managing multiple brands',
      price: '$99',
      billing: 'per month',
      popular: false,
      featured: false,
      cta: 'Start Business Trial',
      href: '/register?plan=business',
      features: [
        { text: '50,000 subscribers', included: true },
        { text: 'Unlimited Freebies', included: true },
        { text: '10 Public Shops', included: true },
        { text: 'Real-time Analytics', included: true },
        { text: 'Advanced A/B Testing', included: true },
        { text: 'Smart Segments', included: true },
        { text: 'Dedicated Support', included: true },
        { text: 'White-label Options', included: true },
        { text: 'Full API Access', included: true },
        { text: '10 Team Members', included: true },
      ],
      icon: Building2,
      gradient: 'from-orange-500 to-red-600'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large organizations with custom requirements and scale',
      price: 'Custom',
      billing: 'tailored pricing',
      popular: false,
      featured: false,
      cta: 'Contact Sales',
      href: '/contact?plan=enterprise',
      features: [
        { text: 'Unlimited subscribers', included: true },
        { text: 'Unlimited Freebies', included: true },
        { text: 'Unlimited Shops', included: true },
        { text: 'Custom Analytics', included: true },
        { text: 'Enterprise A/B Testing', included: true },
        { text: 'AI-powered Segments', included: true },
        { text: '24/7 Phone Support', included: true },
        { text: 'Full White-label', included: true },
        { text: 'Advanced API', included: true },
        { text: 'Unlimited Team Members', included: true },
      ],
      icon: Server,
      gradient: 'from-gray-600 to-gray-800'
    }
  ];

  const features = [
    {
      category: 'Freebie Builder',
      items: [
        { name: 'Drag & Drop Editor', allPlans: true },
        { name: 'Live Preview', allPlans: true },
        { name: 'Template Library', allPlans: true },
        { name: 'Version History', pro: true },
        { name: 'Collaborative Editing', business: true },
      ]
    },
    {
      category: 'Shop Pages',
      items: [
        { name: 'Custom Domain', pro: true },
        { name: 'SEO Optimization', allPlans: true },
        { name: 'Analytics Integration', allPlans: true },
        { name: 'Multiple Shop Pages', pro: true },
        { name: 'White-label Shops', business: true },
      ]
    },
    {
      category: 'Newsletters',
      items: [
        { name: 'Email Sending', allPlans: true },
        { name: 'A/B Testing', pro: true },
        { name: 'Automation Workflows', pro: true },
        { name: 'Advanced Scheduling', business: true },
        { name: 'Deliverability Optimization', business: true },
      ]
    },
    {
      category: 'Security & Compliance',
      items: [
        { name: 'SSL Encryption', allPlans: true },
        { name: 'GDPR Compliance', allPlans: true },
        { name: 'SOC 2 Type II', business: true },
        { name: 'Custom Security Policies', enterprise: true },
        { name: 'Dedicated Security Team', enterprise: true },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Badge variant="secondary" className="mb-6">
              <Zap className="w-4 h-4 mr-2" />
              No credit card required to start
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Simple Pricing,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600"> Powerful Features</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Start free, scale as you grow. Everything you need to build and engage your audience.
            </p>

            {/* Billing Toggle */}
            <div className="flex justify-center mb-12">
              <Tabs defaultValue="monthly" className="w-auto">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  <TabsTrigger value="yearly">
                    Yearly
                    <Badge variant="secondary" className="ml-2 text-xs">Save 20%</Badge>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id} 
                className={`relative ${
                  plan.featured 
                    ? 'border-primary shadow-xl scale-105' 
                    : 'border-muted-foreground/20'
                } transition-all duration-300 hover:shadow-2xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-600">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${plan.gradient} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Pricing */}
                  <div className="text-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.billing !== 'Forever free' && (
                        <span className="text-muted-foreground">/{plan.billing}</span>
                      )}
                    </div>
                    {plan.billing === 'Forever free' && (
                      <p className="text-sm text-muted-foreground mt-1">{plan.billing}</p>
                    )}
                  </div>

                  <Separator />

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        {feature.included ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-5 w-5 text-muted-foreground/50 flex-shrink-0" />
                        )}
                        <span className={`text-sm ${
                          feature.included ? 'text-foreground' : 'text-muted-foreground/60 line-through'
                        }`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    asChild
                    className={`w-full ${
                      plan.featured 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700' 
                        : 'bg-primary hover:bg-primary/90'
                    }`}
                    size="lg"
                  >
                    <Link href={plan.href}>
                      {plan.cta}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Compare Plans</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how our plans stack up across all major features and capabilities
          </p>
        </div>

        <div className="bg-card rounded-lg border shadow-sm">
          {features.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="px-6 py-4 bg-muted/50">
                <h3 className="font-semibold text-lg">{category.category}</h3>
              </div>
              <div className="divide-y">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="grid grid-cols-5 items-center px-6 py-4 hover:bg-muted/30 transition-colors">
                    <div className="col-span-2">
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-center">
                      {item.allPlans ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <XCircle className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                    <div className="text-center">
                      {item.pro || item.allPlans ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <XCircle className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                    <div className="text-center">
                      {item.business || item.pro || item.allPlans ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <XCircle className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about our pricing</p>
        </div>

        <div className="grid gap-6">
          {[
            {
              question: "Can I change plans later?",
              answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately with pro-rated billing."
            },
            {
              question: "Is there a free trial?",
              answer: "All paid plans include a 14-day free trial. No credit card required to start with our free plan."
            },
            {
              question: "What happens if I exceed my subscriber limit?",
              answer: "We'll notify you before you reach your limit. You can upgrade your plan or archive inactive subscribers to stay within limits."
            },
            {
              question: "Do you offer discounts for nonprofits?",
              answer: "Yes, we offer a 50% discount for registered nonprofits. Contact our sales team for verification."
            }
          ].map((faq, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <HelpCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-primary to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Audience?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who trust Machchhamodal to grow their loyal audience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-primary">
              <Link href="/register">
                <Rocket className="w-5 h-5 mr-2" />
                Start Free Today
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              <Link href="/contact">Schedule a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;