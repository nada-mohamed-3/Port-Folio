import React from 'react'
import { IoMdMail } from 'react-icons/io'
import { ABOUT_ME } from '../utils/data'
import ContactInfoCard from '../components/ContactInfoCard'
import { IoPhonePortraitOutline } from 'react-icons/io5'
import emailjs from 'emailjs-com';
import toast from 'react-hot-toast'


export default function ContactMe() {
       function sendEmail(e) {
    e.preventDefault();

    emailjs.sendForm(
      'service_huqehsj', 
      'template_g56oknb', 
      e.target, 
      'hfCog9Jg7Qo6BKb3h'
    ).then(
      () => {
        toast.success("Message sent successfully ✅");
      }, 
      (error) => {
        toast.error("❌ Failed to send: " + error.text);
      }
    );
    
    e.target.reset();
  }
  return (
    <section id='contact'>
       <div className="container mx-auto p-10">
        <div className="w-full lg:w-[60vw] mx-auto">
            <h4 className="sction-title">Contact Me</h4>
            <p className="text-sm text-center mt-4 leading-6">
              "A versatile Front-End Developer with hands-on expertise in modern technologies,
                tools, and frameworks, dedicated to building efficient, scalable,
                and user-centric solutions."
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
             <div>
                   {/* <ContactInfoCard icon={<IoMdMail/>} text={ABOUT_ME.email}/> */}
                   {/* <ContactInfoCard icon={<IoPhonePortraitOutline/>} text={ABOUT_ME.phone}/> */}

                   <ContactInfoCard icon={<IoMdMail/>} text={ABOUT_ME.email}  link="https://mail.google.com/mail/?view=cm&fs=1&to=nadamoamed448@gmail.com"/>
                   <ContactInfoCard icon={<IoPhonePortraitOutline/>} text={ <a href="https://wa.me/201154217995" target="_blank" rel="noopener noreferrer" className="hover:underline"> 01154217995</a>}/>
             </div>
               

            <div>
              <h5 className="md:hidden text-secondary text-lg font-medium mt-4 pt-5">
                 Contact Form
            </h5>  

             <form onSubmit={sendEmail} className='flex flex-col'>
                <input 
                     type="text" 
                     name="fullname" 
                     placeholder='Full Name'
                     id="" 
                     className='input-box'
                     autoComplete='off'
                />
                <input 
                     type="email" 
                     name="email" 
                     placeholder='Email'
                     id="" 
                     className='input-box'
                     autoComplete='off'
                />
                <textarea 
                     type="text" 
                     name="message" 
                     placeholder='Message'
                     id=""
                     rows={3} 
                     className='input-box'
                     autoComplete='off'
                />

                <button className='action-btn btn-scale-anim'>
                       SUBMIT
                </button>

             </form>
            </div>
        </div>
       </div>
    </section>
  )
}
