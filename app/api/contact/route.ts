import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

// Initialize Resend only if API key is available
const getResendInstance = () => {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not set')
  }
  return new Resend(apiKey)
}

const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  service: z.string().min(1, 'Service type is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  smsServiceConsent: z.boolean().optional(),
  smsOffersConsent: z.boolean().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate the form data
    const validatedData = contactFormSchema.parse(body)

    // Check if Resend is configured
    if (!process.env.RESEND_API_KEY) {
      console.log('Contact form submission received (Resend not configured):', validatedData)
      return NextResponse.json({
        success: true,
        message: 'Thank you for your message. We will get back to you soon!'
      })
    }

    // Send email using Resend
    const resend = getResendInstance()
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Miracle Man Plumbing <notifications@miraclemanplumbing.net>',
      to: process.env.CONTACT_EMAIL || 'miraclemanplumbing@yahoo.com',
      replyTo: validatedData.email,
      subject: `New Contact Form Submission - ${validatedData.service}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Phone:</strong> ${validatedData.phone}</p>
        <p><strong>Service:</strong> ${validatedData.service}</p>
        <p><strong>Agreed to service texts (request and appointments):</strong> ${validatedData.smsServiceConsent ? 'Yes (checked the box on the website form)' : 'No'}</p>
        <p><strong>Agreed to offer texts (offers and specials):</strong> ${validatedData.smsOffersConsent ? 'Yes (checked the box on the website form)' : 'No'}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
      `,
    })
    
    return NextResponse.json({ 
      success: true, 
      message: 'Thank you for your message. We will get back to you soon!' 
    })
  } catch (error) {
    console.error('Contact form error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid form data', details: error.issues },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}