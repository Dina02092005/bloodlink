import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabaseClient'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, email, password, phone, blood_group, city, availability } = body

        // 1. Sign up user in Supabase Auth (Optional but recommended for security)
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
        })

        if (authError) {
            return NextResponse.json({ message: authError.message }, { status: 400 })
        }

        // 2. Insert into 'donors' table
        const { error: dbError } = await supabase
            .from('donors')
            .insert([
                {
                    id: authData.user?.id, // Link to auth user
                    name,
                    email,
                    phone,
                    blood_group,
                    city,
                    availability
                }
            ])

        if (dbError) {
            return NextResponse.json({ message: dbError.message }, { status: 400 })
        }

        return NextResponse.json({ message: 'User registered successfully' }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 })
    }
}
