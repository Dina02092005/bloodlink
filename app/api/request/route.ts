import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabaseClient'
import { twilioClient } from '@/lib/twilioClient'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { patient_name, blood_group, units, hospital, city, urgency, contact_number } = body

        // 1. Insert request into Supabase
        const { data: requestData, error: dbError } = await supabase
            .from('requests')
            .insert([
                {
                    patient_name,
                    blood_group,
                    units,
                    hospital,
                    city,
                    urgency,
                    contact_number
                }
            ])
            .select()

        if (dbError) {
            return NextResponse.json({ message: dbError.message }, { status: 400 })
        }

        // 2. Find matching donors
        // Simple matching: Exact blood group and city
        // In production, you might want compatible blood groups (e.g. O- matches everyone)
        const { data: donors, error: donorError } = await supabase
            .from('donors')
            .select('phone, name')
            .eq('city', city)
            .eq('blood_group', blood_group)
            .eq('availability', true)

        if (donorError) {
            console.error('Error fetching donors:', donorError)
            // We still return success for the request creation, but log this
        }

        let donorsNotified = 0

        // 3. Send WhatsApp alerts
        if (donors && donors.length > 0) {
            const messageBody = `🚨 *EMERGENCY BLOOD REQUEST* 🚨\n\n` +
                `Patient: ${patient_name}\n` +
                `Group: ${blood_group} (${units} units)\n` +
                `Hospital: ${hospital}, ${city}\n` +
                `Urgency: ${urgency.toUpperCase()}\n\n` +
                `Please contact: ${contact_number}\n` +
                `Reply if you can help!`

            const promises = donors.map(donor => {
                // Ensure phone has whatsapp: prefix if using Twilio WhatsApp
                const to = donor.phone.startsWith('whatsapp:') ? donor.phone : `whatsapp:${donor.phone}`
                const from = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886'

                return twilioClient.messages.create({
                    body: messageBody,
                    from: from,
                    to: to
                }).then(() => {
                    donorsNotified++
                }).catch(err => {
                    console.error(`Failed to send to ${donor.phone}:`, err)
                })
            })

            await Promise.allSettled(promises)
        }

        return NextResponse.json({
            message: 'Request submitted successfully',
            donorsNotified
        }, { status: 200 })

    } catch (error) {
        console.error('Server error:', error)
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 })
    }
}
