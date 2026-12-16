import React, { useRef, useState } from 'react'
import TitleHeader from '../components/TitleHeader'
import emailjs from '@emailjs/browser'
import ContactExperience from '../components/Models/contact/ContactExperience'

const Contact = () => {

    const formRef = useRef(null)
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
            )

            //Reset form
            setForm({ name: '', email: '', message: '' })
        } catch (error) {
            console.log('Emailjs error', error)
        } finally {
            setLoading(false)
        }
        // Reset form after submission
    }

    return (
        <section id='contact' className='flex-center section-padding'>
            <div className='w-full h-full md:px-10 px-5'>
                <TitleHeader title="Get In Touch With Me" sub="Have questions or ideas?Let's talk!" />

                <div className='mt-16 grid-12-cols'>
                    {/* Contact form -Left side */}
                    <div className='xl:col-span-5'>
                        <div className='flex-center card-border rounded-xl p-10'>
                            <form onSubmit={handleSubmit} className='w-full flex flex-col gap-7' ref={formRef}>

                                <div>
                                    <label htmlFor="name">Name</label>
                                    <input type="text"
                                        id='name'
                                        name='name'
                                        placeholder='Your name'
                                        value={form.name}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input type="email"
                                        id='email'
                                        name='email'
                                        placeholder='Your email address'
                                        value={form.email}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div>
                                    <label htmlFor="message">Your Message</label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        rows="5"
                                        placeholder='How can I help you?'
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button type='submit' >
                                    <div className='cta-button group'>
                                        <div className='bg-circle' />
                                        <p className='text'>
                                            {loading ? 'Sending...' : 'Send Message'}
                                            </p>
                                        <div className='arrow-wrapper'>
                                            <img src="/images/arrow-down.svg" alt="arrow" />
                                        </div>
                                    </div>
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* 3D Experience - Right Side */}
                    <div className='xl:col-span-7 min-h-96'>
                        <div className='w-full h-full bg-[#cd7c2e] hover:cursor-grab rounded-3xl overflow-hidden'>
                            <ContactExperience />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact