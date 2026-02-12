'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Truck, Loader2 } from 'lucide-react'

export default function RequestBlood() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        patient_name: '',
        blood_group: '',
        units: 1,
        hospital: '',
        city: '',
        urgency: 'high',
        contact_number: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await fetch('/api/request', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                const data = await res.json()
                alert(`Request submitted! ${data.donorsNotified} donors notified.`)
                router.push('/')
            } else {
                const error = await res.json()
                alert(error.message || 'Request failed')
            }
        } catch (error) {
            console.error(error)
            alert('An error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-red-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <Truck className="mx-auto h-12 w-12 text-brand-red fill-current" />
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Request Emergency Blood
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        We will instantly notify matching donors in your city.
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input
                                name="patient_name"
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                placeholder="Patient Name"
                                value={formData.patient_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex">
                            <select
                                name="blood_group"
                                required
                                className="appearance-none rounded-none relative block w-1/2 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                value={formData.blood_group}
                                onChange={handleChange}
                            >
                                <option value="">Blood Group</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                            </select>
                            <input
                                name="units"
                                type="number"
                                min="1"
                                required
                                className="appearance-none rounded-none relative block w-1/2 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                placeholder="Units"
                                value={formData.units}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <input
                                name="hospital"
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                placeholder="Hospital Name"
                                value={formData.hospital}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <input
                                name="city"
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <select
                                name="urgency"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                value={formData.urgency}
                                onChange={handleChange}
                            >
                                <option value="critical">Critical (Immediate)</option>
                                <option value="high">High (Within 2-4 hours)</option>
                                <option value="medium">Medium (Within 24 hours)</option>
                            </select>
                        </div>
                        <div>
                            <input
                                name="contact_number"
                                type="tel"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-brand-red focus:border-brand-red focus:z-10 sm:text-sm"
                                placeholder="Contact Number"
                                value={formData.contact_number}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-red hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Broadcast Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
