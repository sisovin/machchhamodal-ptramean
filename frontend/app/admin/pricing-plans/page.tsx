import { getUserFromToken } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Plus, Edit, Trash2, ArrowLeft, Settings, DollarSign } from 'lucide-react'
import Link from 'next/link'

const prisma = new PrismaClient()

async function createPricingPlan(formData: FormData) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        throw new Error('Access denied')
    }

    const name = formData.get('name') as string
    const displayName = formData.get('displayName') as string
    const description = formData.get('description') as string
    const price = parseFloat(formData.get('price') as string)
    const currency = formData.get('currency') as string
    const billingInterval = formData.get('billingInterval') as string
    const trialDays = parseInt(formData.get('trialDays') as string)
    const isPopular = formData.get('isPopular') === 'on'
    const isActive = formData.get('isActive') === 'on'
    const sortOrder = parseInt(formData.get('sortOrder') as string)

    if (!name || !displayName || isNaN(price)) {
        throw new Error('Required fields are missing')
    }

    await prisma.pricingPlan.create({
        data: {
            name: name.trim(),
            displayName: displayName.trim(),
            description: description?.trim(),
            price,
            currency: currency || 'USD',
            billingInterval: billingInterval || 'month',
            trialDays: trialDays || 0,
            isPopular,
            isActive,
            sortOrder: sortOrder || 0,
        },
    })
}

async function updatePricingPlan(formData: FormData) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        throw new Error('Access denied')
    }

    const id = formData.get('id') as string
    const name = formData.get('name') as string
    const displayName = formData.get('displayName') as string
    const description = formData.get('description') as string
    const price = parseFloat(formData.get('price') as string)
    const currency = formData.get('currency') as string
    const billingInterval = formData.get('billingInterval') as string
    const trialDays = parseInt(formData.get('trialDays') as string)
    const isPopular = formData.get('isPopular') === 'on'
    const isActive = formData.get('isActive') === 'on'
    const sortOrder = parseInt(formData.get('sortOrder') as string)

    if (!id || !name || !displayName || isNaN(price)) {
        throw new Error('Required fields are missing')
    }

    await prisma.pricingPlan.update({
        where: { id },
        data: {
            name: name.trim(),
            displayName: displayName.trim(),
            description: description?.trim(),
            price,
            currency: currency || 'USD',
            billingInterval: billingInterval || 'month',
            trialDays: trialDays || 0,
            isPopular,
            isActive,
            sortOrder: sortOrder || 0,
        },
    })
}

async function deletePricingPlan(id: string) {
    'use server'

    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        throw new Error('Not authenticated')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        throw new Error('Access denied')
    }

    // Check if plan has active subscriptions
    const activeSubscriptions = await prisma.userSubscription.count({
        where: {
            planId: id,
            status: 'active'
        }
    })

    if (activeSubscriptions > 0) {
        throw new Error('Cannot delete plan with active subscriptions')
    }

    await prisma.pricingPlan.delete({
        where: { id }
    })
}

export default async function AdminPricingPlansPage() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('accessToken')?.value

    if (!accessToken) {
        redirect('/login')
    }

    const user = await getUserFromToken(accessToken)

    if (!user || !user.roles.includes('admin')) {
        redirect('/dashboard')
    }

    const plans = await prisma.pricingPlan.findMany({
        include: {
            features: {
                orderBy: { sortOrder: 'asc' }
            },
            _count: {
                select: { subscriptions: true }
            }
        },
        orderBy: { sortOrder: 'asc' }
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/dashboard">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Dashboard
                                </Link>
                            </Button>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple-600 rounded-lg flex items-center justify-center">
                                <Settings className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Pricing Plans Management</h1>
                                <p className="text-sm text-gray-500">Manage your pricing plans and features</p>
                            </div>
                        </div>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Plan
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle>Create New Pricing Plan</DialogTitle>
                                    <DialogDescription>
                                        Add a new pricing plan to your offerings.
                                    </DialogDescription>
                                </DialogHeader>
                                <form action={createPricingPlan} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Plan Name *</Label>
                                            <Input id="name" name="name" required placeholder="e.g., pro, business" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="displayName">Display Name *</Label>
                                            <Input id="displayName" name="displayName" required placeholder="e.g., Pro Plan" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea id="description" name="description" placeholder="Plan description..." />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="price">Price *</Label>
                                            <Input id="price" name="price" type="number" step="0.01" required placeholder="29.99" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="currency">Currency</Label>
                                            <Select name="currency" defaultValue="USD">
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="USD">USD</SelectItem>
                                                    <SelectItem value="EUR">EUR</SelectItem>
                                                    <SelectItem value="GBP">GBP</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="billingInterval">Billing</Label>
                                            <Select name="billingInterval" defaultValue="month">
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="month">Monthly</SelectItem>
                                                    <SelectItem value="year">Yearly</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="trialDays">Trial Days</Label>
                                            <Input id="trialDays" name="trialDays" type="number" defaultValue="0" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="sortOrder">Sort Order</Label>
                                            <Input id="sortOrder" name="sortOrder" type="number" defaultValue="0" />
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                        <div className="flex items-center space-x-2">
                                            <Switch id="isPopular" name="isPopular" />
                                            <Label htmlFor="isPopular">Popular Plan</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Switch id="isActive" name="isActive" defaultChecked />
                                            <Label htmlFor="isActive">Active</Label>
                                        </div>
                                    </div>
                                    <div className="flex justify-end space-x-2">
                                        <DialogTrigger asChild>
                                            <Button type="button" variant="outline">Cancel</Button>
                                        </DialogTrigger>
                                        <Button type="submit">Create Plan</Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <DollarSign className="w-5 h-5 mr-2" />
                            Pricing Plans ({plans.length})
                        </CardTitle>
                        <CardDescription>
                            Manage your pricing plans and their features. Changes are reflected immediately on the pricing page.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {plans.length === 0 ? (
                            <div className="text-center py-12">
                                <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">No pricing plans yet</h3>
                                <p className="text-gray-500 mb-4">Create your first pricing plan to get started.</p>
                                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Create First Plan
                                </Button>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Features</TableHead>
                                        <TableHead>Subscriptions</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {plans.map((plan) => (
                                        <TableRow key={plan.id}>
                                            <TableCell>
                                                <div>
                                                    <div className="font-medium">{plan.displayName}</div>
                                                    <div className="text-sm text-gray-500">{plan.name}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="font-medium">
                                                    {plan.price === 0 ? 'Free' : `$${plan.price}`}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {plan.billingInterval === 'month' ? 'per month' : 'per year'}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center space-x-2">
                                                    <Badge variant={plan.isActive ? 'default' : 'secondary'}>
                                                        {plan.isActive ? 'Active' : 'Inactive'}
                                                    </Badge>
                                                    {plan.isPopular && (
                                                        <Badge variant="outline">Popular</Badge>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    {plan.features.length} features
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    {plan._count.subscriptions} subscriptions
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end space-x-2">
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button variant="outline" size="sm">
                                                                <Edit className="w-4 h-4" />
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent className="max-w-2xl">
                                                            <DialogHeader>
                                                                <DialogTitle>Edit Pricing Plan</DialogTitle>
                                                                <DialogDescription>
                                                                    Update the pricing plan details.
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <form action={updatePricingPlan} className="space-y-4">
                                                                <input type="hidden" name="id" value={plan.id} />
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-name">Plan Name *</Label>
                                                                        <Input id="edit-name" name="name" required defaultValue={plan.name} />
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-displayName">Display Name *</Label>
                                                                        <Input id="edit-displayName" name="displayName" required defaultValue={plan.displayName} />
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="edit-description">Description</Label>
                                                                    <Textarea id="edit-description" name="description" defaultValue={plan.description || ''} />
                                                                </div>
                                                                <div className="grid grid-cols-3 gap-4">
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-price">Price *</Label>
                                                                        <Input id="edit-price" name="price" type="number" step="0.01" required defaultValue={plan.price.toString()} />
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-currency">Currency</Label>
                                                                        <Select name="currency" defaultValue={plan.currency}>
                                                                            <SelectTrigger>
                                                                                <SelectValue />
                                                                            </SelectTrigger>
                                                                            <SelectContent>
                                                                                <SelectItem value="USD">USD</SelectItem>
                                                                                <SelectItem value="EUR">EUR</SelectItem>
                                                                                <SelectItem value="GBP">GBP</SelectItem>
                                                                            </SelectContent>
                                                                        </Select>
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-billingInterval">Billing</Label>
                                                                        <Select name="billingInterval" defaultValue={plan.billingInterval}>
                                                                            <SelectTrigger>
                                                                                <SelectValue />
                                                                            </SelectTrigger>
                                                                            <SelectContent>
                                                                                <SelectItem value="month">Monthly</SelectItem>
                                                                                <SelectItem value="year">Yearly</SelectItem>
                                                                            </SelectContent>
                                                                        </Select>
                                                                    </div>
                                                                </div>
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-trialDays">Trial Days</Label>
                                                                        <Input id="edit-trialDays" name="trialDays" type="number" defaultValue={plan.trialDays.toString()} />
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <Label htmlFor="edit-sortOrder">Sort Order</Label>
                                                                        <Input id="edit-sortOrder" name="sortOrder" type="number" defaultValue={plan.sortOrder.toString()} />
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center space-x-6">
                                                                    <div className="flex items-center space-x-2">
                                                                        <Switch id="edit-isPopular" name="isPopular" defaultChecked={plan.isPopular} />
                                                                        <Label htmlFor="edit-isPopular">Popular Plan</Label>
                                                                    </div>
                                                                    <div className="flex items-center space-x-2">
                                                                        <Switch id="edit-isActive" name="isActive" defaultChecked={plan.isActive} />
                                                                        <Label htmlFor="edit-isActive">Active</Label>
                                                                    </div>
                                                                </div>
                                                                <div className="flex justify-end space-x-2">
                                                                    <DialogTrigger asChild>
                                                                        <Button type="button" variant="outline">Cancel</Button>
                                                                    </DialogTrigger>
                                                                    <Button type="submit">Update Plan</Button>
                                                                </div>
                                                            </form>
                                                        </DialogContent>
                                                    </Dialog>

                                                    <AlertDialog>
                                                        <AlertDialogTrigger asChild>
                                                            <Button variant="outline" size="sm" disabled={plan._count.subscriptions > 0}>
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </AlertDialogTrigger>
                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>Delete Pricing Plan</AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    Are you sure you want to delete "{plan.displayName}"? This action cannot be undone.
                                                                    {plan._count.subscriptions > 0 && (
                                                                        <span className="block mt-2 text-red-600 font-medium">
                                                                            This plan has {plan._count.subscriptions} active subscriptions and cannot be deleted.
                                                                        </span>
                                                                    )}
                                                                </AlertDialogDescription>
                                                            </AlertDialogHeader>
                                                            <AlertDialogFooter>
                                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                <AlertDialogAction
                                                                    onClick={() => deletePricingPlan(plan.id)}
                                                                    disabled={plan._count.subscriptions > 0}
                                                                    className="bg-red-600 hover:bg-red-700"
                                                                >
                                                                    Delete Plan
                                                                </AlertDialogAction>
                                                            </AlertDialogFooter>
                                                        </AlertDialogContent>
                                                    </AlertDialog>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
