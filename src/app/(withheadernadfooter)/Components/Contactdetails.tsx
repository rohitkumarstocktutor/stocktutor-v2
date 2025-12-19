import React from 'react';
import { FaBuilding } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Link from 'next/link';
import { FaPhone, FaClock } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import '@fontsource/alfa-slab-one'

interface ContactInfoProps {
  email: string;
  phone: string;
  whatsappPhone: string;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ email, phone, whatsappPhone}) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '450px', textAlign: 'left' }}>
      <h2 style={{ fontFamily: 'alfa slab one', fontSize:'28px',color: '#FFCB42' }}>We'd love to hear from you!</h2>
      <p style={{ fontSize: '16px',color:'white', lineHeight: '1.5' }}>
        Whether you have questions, feedback, or need assistance, our team is here to help. Please reach out to us using any of the methods below. We strive to respond to all inquiries within 24 hours.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0' ,gap:'12px', color:'white'}}>
        <MdEmail style={{fontSize:'24px'}}/>
        <Link href={`mailto:${email}`} style={{ textDecoration: 'none'}}>{email}</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0' , gap:'12px',color:'white'}}>
        <FaPhone style={{fontSize:'24px'}}/>
        <Link href={`tel:${phone}`} style={{ textDecoration: 'none' }}>{phone}</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0' , gap:'12px',color:'white'}}>
        <IoLogoWhatsapp style={{fontSize:'24px'}}/>
        <Link href="https://wa.me/919266084647" target='blank' style={{ textDecoration: 'none' }}>{whatsappPhone}</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0', gap:'12px', color:'white'}}>
        <FaClock style={{ fontSize: '24px' }} />
        <span>11:00 AM - 08:00 PM</span>
      </div>
    </div>
  );
};

export default ContactInfo;
