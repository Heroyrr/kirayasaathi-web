import type { Metadata } from 'next'
import TrialForm from '@/components/TrialForm'
import { SITE } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Start your 30-day free trial',
  description: `Try ${SITE.ownerApp} free for 30 days: PG and rent management app for owners and landlords. Fill the form and we set up your account.`,
  alternates: { canonical: '/free-trial' },
}

export default function FreeTrialPage() {
  return (
    <div className="pgx">
      <div className="wrap pgw">
        <span className="tey">30-day free trial</span>
        <h1>Start your free trial of {SITE.ownerApp}</h1>
        <p className="tmu">Tell us a little about your property. We create your account and message you on WhatsApp. No card needed.</p>
        <TrialForm />
      </div>
    </div>
  )
}
