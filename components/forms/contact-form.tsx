'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { trackLead } from '@/lib/ad-pixels'

const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  service: z.string().min(1, 'Service type is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  // Optional SMS consent for A2P 10DLC texting. Carriers require marketing texts to have their own
  // consent, so service texts and offers are separate boxes. Both must stay optional and unchecked.
  smsServiceConsent: z.boolean().optional(),
  smsOffersConsent: z.boolean().optional(),
})

type ContactFormData = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      smsServiceConsent: false,
      smsOffersConsent: false,
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      const result = await response.json()
      
      if (response.ok) {
        trackLead()
        toast({
          title: 'Message sent!',
          description: result.message,
        })
        reset()
      } else {
        throw new Error(result.error || 'Failed to send message')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send message',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name" className="text-[#0B2545] font-medium">Name *</Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email" className="text-[#0B2545] font-medium">Email *</Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone" className="text-[#0B2545] font-medium">Phone *</Label>
          <Input
            id="phone"
            {...register('phone')}
            placeholder="(555) 123-4567"
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="service" className="text-[#0B2545] font-medium">Service Type *</Label>
          <Select onValueChange={(value) => setValue('service', value)}>
            <SelectTrigger className="bg-white text-[#0B2545]">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emergency">Emergency Repair</SelectItem>
              <SelectItem value="installation">Installation</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="drain-cleaning">Drain Cleaning</SelectItem>
              <SelectItem value="water-heater">Water Heater</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.service && (
            <p className="text-sm text-destructive mt-1">{errors.service.message}</p>
          )}
        </div>
      </div>
      
      <div>
        <div className="space-y-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register('smsServiceConsent')}
              className="accent-[#EDB23A] w-5 h-5 mt-0.5 shrink-0"
            />
            <span className="text-sm text-gray-700">
              Yes, text me about my request and appointments from Miracle Man Plumbing. (Optional)
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register('smsOffersConsent')}
              className="accent-[#EDB23A] w-5 h-5 mt-0.5 shrink-0"
            />
            <span className="text-sm text-gray-700">
              Yes, also text me occasional offers and specials from Miracle Man Plumbing. (Optional)
            </span>
          </label>
        </div>
        <p className="text-xs text-gray-500 mt-2 ml-8">
          Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is
          not required to purchase. See our{' '}
          <Link href="/terms" target="_blank" className="underline">Terms</Link> and{' '}
          <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link>.
        </p>
      </div>

      <div>
        <Label htmlFor="message" className="text-[#0B2545] font-medium">Message *</Label>
        <Textarea
          id="message"
          {...register('message')}
          placeholder="Describe your plumbing needs..."
          rows={5}
        />
        {errors.message && (
          <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
        )}
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#EDB23A] hover:bg-[#C08222] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Get Free Quote'}
      </button>
    </form>
  )
}