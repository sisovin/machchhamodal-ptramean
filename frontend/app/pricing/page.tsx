import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Rocket,
  Crown,
  Building2,
  Server,
  Zap,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function PricingPage() {
  // Fetch pricing plans from database
  const plans = await prisma.pricingPlan.findMany({
    where: { isActive: true },
    include: {
      features: {
        orderBy: { sortOrder: 'asc' }
      }
    },
    orderBy: { sortOrder: 'asc' }
  })

  // Map plan names to icons
  const planIcons = {
    creator: Rocket,
    pro: Crown,
    business: Building2,
    enterprise: Server,
  }

  // Map plan names to gradients
  const planGradients = {
    creator: 'from-blue-500 to-blue-600',
    pro: 'from-purple-500 to-pink-600',
    business: 'from-orange-500 to-red-600',
    enterprise: 'from-gray-600 to-gray-800',
  }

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
            const IconComponent = planIcons[plan.name as keyof typeof planIcons] || Rocket
            const gradient = planGradients[plan.name as keyof typeof planGradients] || 'from-blue-500 to-blue-600'

            return (
              <Card
                key={plan.id}
                className={`relative ${plan.isPopular
                  ? 'border-primary shadow-xl scale-105'
                  : 'border-muted-foreground/20'
                  } transition-all duration-300 hover:shadow-2xl`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-600">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${gradient} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{plan.displayName}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Pricing */}
                  <div className="text-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">
                        {plan.price === 0 ? 'Free' : `$${plan.price}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-muted-foreground">/{plan.billingInterval}</span>
                      )}
                    </div>
                    {plan.price === 0 && (
                      <p className="text-sm text-muted-foreground mt-1">Forever free</p>
                    )}
                  </div>

                  <Separator />

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature.id} className="flex items-center space-x-3">
                        {feature.isIncluded ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-5 w-5 text-muted-foreground/50 flex-shrink-0" />
                        )}
                        <span className="text-sm">{feature.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    asChild
                    className={`w-full ${plan.isPopular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700'
                      : 'bg-primary hover:bg-primary/90'
                      }`}
                    size="lg"
                  >
                    <Link href={`/register?plan=${plan.name}`}>
                      {plan.price === 0 ? 'Get Started Free' : `Start ${plan.displayName} Trial`}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )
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

        <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Features</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="text-center p-4 font-semibold min-w-[120px]">
                      {plan.displayName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans[0]?.features.map((feature, index) => (
                  <tr key={feature.id} className="border-b">
                    <td className="p-4 font-medium">{feature.name}</td>
                    {plans.map((plan) => {
                      const planFeature = plan.features[index]
                      return (
                        <td key={plan.id} className="text-center p-4">
                          {planFeature?.isIncluded ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-5 w-5 text-muted-foreground/50 mx-auto" />
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
  )
}