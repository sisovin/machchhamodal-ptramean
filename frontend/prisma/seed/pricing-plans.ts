import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding pricing plans...')

    // Clear existing data
    await prisma.planFeature.deleteMany()
    await prisma.pricingPlan.deleteMany()

    // Create pricing plans
    const creatorPlan = await prisma.pricingPlan.create({
        data: {
            name: 'creator',
            displayName: 'Creator',
            description: 'Perfect for individual creators starting their audience journey',
            price: 0,
            billingInterval: 'month',
            trialDays: 0,
            isPopular: false,
            sortOrder: 1,
        },
    })

    const proPlan = await prisma.pricingPlan.create({
        data: {
            name: 'pro',
            displayName: 'Pro',
            description: 'For growing creators who need advanced features and scaling',
            price: 29,
            billingInterval: 'month',
            trialDays: 14,
            isPopular: true,
            sortOrder: 2,
        },
    })

    const businessPlan = await prisma.pricingPlan.create({
        data: {
            name: 'business',
            displayName: 'Business',
            description: 'For established businesses and agencies managing multiple brands',
            price: 99,
            billingInterval: 'month',
            trialDays: 14,
            isPopular: false,
            sortOrder: 3,
        },
    })

    const enterprisePlan = await prisma.pricingPlan.create({
        data: {
            name: 'enterprise',
            displayName: 'Enterprise',
            description: 'For large organizations with custom requirements and scale',
            price: 0, // Custom pricing
            billingInterval: 'month',
            trialDays: 0,
            isPopular: false,
            sortOrder: 4,
        },
    })

    // Create features for Creator plan
    const creatorFeatures = [
        { name: '1,000 subscribers', isIncluded: true },
        { name: '5 Freebies', isIncluded: true },
        { name: '1 Public Shop', isIncluded: true },
        { name: 'Basic Analytics', isIncluded: true },
        { name: 'Drag & Drop Builder', isIncluded: true },
        { name: 'Email Support', isIncluded: true },
        { name: 'A/B Testing', isIncluded: false },
        { name: 'Advanced Segments', isIncluded: false },
        { name: 'API Access', isIncluded: false },
        { name: 'Team Members', isIncluded: false },
    ]

    for (let i = 0; i < creatorFeatures.length; i++) {
        await prisma.planFeature.create({
            data: {
                planId: creatorPlan.id,
                name: creatorFeatures[i].name,
                isIncluded: creatorFeatures[i].isIncluded,
                sortOrder: i + 1,
            },
        })
    }

    // Create features for Pro plan
    const proFeatures = [
        { name: '10,000 subscribers', isIncluded: true },
        { name: 'Unlimited Freebies', isIncluded: true },
        { name: '3 Public Shops', isIncluded: true },
        { name: 'Advanced Analytics', isIncluded: true },
        { name: 'A/B Testing', isIncluded: true },
        { name: 'Advanced Segments', isIncluded: true },
        { name: 'Priority Support', isIncluded: true },
        { name: 'Custom Domains', isIncluded: true },
        { name: 'Basic API Access', isIncluded: true },
        { name: '3 Team Members', isIncluded: true },
    ]

    for (let i = 0; i < proFeatures.length; i++) {
        await prisma.planFeature.create({
            data: {
                planId: proPlan.id,
                name: proFeatures[i].name,
                isIncluded: proFeatures[i].isIncluded,
                sortOrder: i + 1,
            },
        })
    }

    // Create features for Business plan
    const businessFeatures = [
        { name: '50,000 subscribers', isIncluded: true },
        { name: 'Unlimited Freebies', isIncluded: true },
        { name: '10 Public Shops', isIncluded: true },
        { name: 'Real-time Analytics', isIncluded: true },
        { name: 'Advanced A/B Testing', isIncluded: true },
        { name: 'Smart Segments', isIncluded: true },
        { name: 'Dedicated Support', isIncluded: true },
        { name: 'White-label Options', isIncluded: true },
        { name: 'Full API Access', isIncluded: true },
        { name: '10 Team Members', isIncluded: true },
    ]

    for (let i = 0; i < businessFeatures.length; i++) {
        await prisma.planFeature.create({
            data: {
                planId: businessPlan.id,
                name: businessFeatures[i].name,
                isIncluded: businessFeatures[i].isIncluded,
                sortOrder: i + 1,
            },
        })
    }

    // Create features for Enterprise plan
    const enterpriseFeatures = [
        { name: 'Unlimited subscribers', isIncluded: true },
        { name: 'Unlimited Freebies', isIncluded: true },
        { name: 'Unlimited Shops', isIncluded: true },
        { name: 'Custom Analytics', isIncluded: true },
        { name: 'Enterprise A/B Testing', isIncluded: true },
        { name: 'AI-powered Segments', isIncluded: true },
        { name: '24/7 Phone Support', isIncluded: true },
        { name: 'Full White-label', isIncluded: true },
        { name: 'Advanced API', isIncluded: true },
        { name: 'Unlimited Team Members', isIncluded: true },
    ]

    for (let i = 0; i < enterpriseFeatures.length; i++) {
        await prisma.planFeature.create({
            data: {
                planId: enterprisePlan.id,
                name: enterpriseFeatures[i].name,
                isIncluded: enterpriseFeatures[i].isIncluded,
                sortOrder: i + 1,
            },
        })
    }

    console.log('Pricing plans seeded successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
