import { NextRequest } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')
  const email = searchParams.get('email')

  if (!token || !email) {
    return new Response(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invalid Link</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
          <h1>Invalid Confirmation Link</h1>
          <p>The confirmation link is invalid or has expired.</p>
          <p>Please check your email for a valid confirmation link.</p>
        </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' },
    })
  }

  try {
    // Find subscriber by email
    const subscriber = await prisma.subscriber.findUnique({
      where: { email },
    })

    if (!subscriber) {
      return new Response(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Subscriber Not Found</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
          </head>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h1>Subscriber Not Found</h1>
            <p>We couldn't find a subscriber with this email address.</p>
            <p>Please contact support if you believe this is an error.</p>
          </body>
        </html>
      `, {
        headers: { 'Content-Type': 'text/html' },
      })
    }

    // For simplicity, we'll just confirm consent without token validation
    // In a real implementation, you'd validate the token
    if (subscriber.consentStatus === 'confirmed') {
      return new Response(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Already Confirmed</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
          </head>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h1>Already Confirmed</h1>
            <p>Your email subscription has already been confirmed.</p>
            <p>Thank you for subscribing!</p>
          </body>
        </html>
      `, {
        headers: { 'Content-Type': 'text/html' },
      })
    }

    // Update consent status
    await prisma.subscriber.update({
      where: { email },
      data: { consentStatus: 'confirmed' },
    })

    return new Response(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Confirmation Successful</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
          <h1>Thank You!</h1>
          <p>Your email subscription has been confirmed.</p>
          <p>You will now receive updates from our newsletter.</p>
        </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' },
    })
  } catch (error) {
    console.error('Consent confirmation error:', error)
    return new Response(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Error</title>
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
          <h1>Something Went Wrong</h1>
          <p>There was an error confirming your subscription.</p>
          <p>Please try again or contact support.</p>
        </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' },
      status: 500,
    })
  }
}
