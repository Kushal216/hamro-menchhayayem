'use client';
import Image from 'next/image';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaInstagram,
  FaFacebook,
  FaLink,
} from 'react-icons/fa';

function OurCard({
  image,
  name,
  position,
  website,
  phone,
  email,
  linkedin,
  instagram,
  facebook,
  imgHeight = 200,
  imgWidth = 200,
  variant = 'default',
}) {
  const isProfile = variant === 'profile';

  return (
    <div className={`flex justify-center ${isProfile ? 'h-full' : ''}`}>
      <div
        className={
          isProfile
            ? 'flex h-full w-full flex-col items-center gap-3 rounded-md bg-white p-6 text-center shadow-sm'
            : 'mt-3 rounded-2xl p-3 shadow-lg'
        }
      >
        <div
          className={`relative flex justify-center ${
            isProfile ? 'overflow-hidden rounded-full border-2 border-[#E7F3EF]' : ''
          }`}
          style={{ height: imgHeight, width: imgWidth }}
        >
          <Image
            src={image || '/images/fallback-image.jpg'}
            alt={name}
            fill
            className={isProfile ? 'rounded-full object-cover' : 'rounded-3xl object-cover'}
          />
        </div>

        <div
          className={
            isProfile
              ? 'flex flex-wrap items-center justify-center gap-1 text-lg font-semibold text-[#111827]'
              : 'mt-2 flex items-center justify-center text-2xl font-bold'
          }
        >
          {name}
          {website && (
            <a href={website} target="_blank" rel="noopener noreferrer">
              <FaLink size={26} className="pl-2" />
            </a>
          )}
        </div>

        {position && (
          <div
            className={`flex justify-center ${
              isProfile ? 'text-sm text-[#00796B]' : 'text-[#303030]'
            }`}
          >
            {position}
          </div>
        )}

        <div
          className={`flex justify-center gap-4 ${
            isProfile ? 'mt-auto pt-1' : 'mt-3'
          }`}
        >
          {phone && (
            <a href={`tel:${phone}`}>
              <FaPhoneAlt size={20} className="text-[#018378]" />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`}>
              <FaEnvelope size={20} className="text-[#018378]" />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn size={20} className="text-[#018378]" />
            </a>
          )}
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              <FaInstagram size={20} className="text-[#018378]" />
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noopener noreferrer">
              <FaFacebook size={20} className="text-[#018378]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default OurCard;
