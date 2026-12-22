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
  const isCreator = variant === 'creator';
  const isStyledProfile = isProfile || isCreator;
  const creatorSocialLinkClass =
    'inline-flex size-9 items-center justify-center rounded-full bg-[#F3F4F6] text-[#4B5563] transition-colors hover:bg-[#E7F3EF] hover:text-[#00796B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]';

  return (
    <div className={`flex justify-center ${isStyledProfile ? 'h-full' : ''}`}>
      <div
        className={
          isStyledProfile
            ? `flex h-full w-full flex-col items-center rounded-md bg-white p-6 text-center shadow-sm ${
                isCreator ? 'gap-6' : 'gap-3'
              }`
            : 'mt-3 rounded-2xl p-3 shadow-lg'
        }
      >
        <div
          className={`relative flex justify-center ${
            isStyledProfile
              ? 'overflow-hidden rounded-full border-2 border-[#E7F3EF]'
              : ''
          }`}
          style={{ height: imgHeight, width: imgWidth }}
        >
          <Image
            src={image || '/images/fallback-image.jpg'}
            alt={name}
            fill
            className={
              isStyledProfile ? 'rounded-full object-cover' : 'rounded-3xl object-cover'
            }
          />
        </div>

        <div
          className={
            isCreator
              ? 'flex flex-wrap items-center justify-center gap-1 text-lg font-medium text-[#111827]'
              : isProfile
                ? 'flex flex-wrap items-center justify-center gap-1 text-lg font-semibold text-[#111827]'
                : 'mt-2 flex items-center justify-center text-2xl font-bold'
          }
        >
          {name}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} को वेबसाइट खोल्नुहोस्`}
              className={isCreator ? 'text-[#00796B]' : ''}
            >
              <FaLink
                size={isCreator ? 16 : 26}
                className={isCreator ? 'pl-1' : 'pl-2'}
              />
            </a>
          )}
        </div>

        {position && (
          <div
            className={`flex justify-center ${
              isStyledProfile ? 'text-sm text-[#00796B]' : 'text-[#303030]'
            }`}
          >
            {position}
          </div>
        )}

        <div
          className={
            isCreator
              ? 'flex w-full items-center justify-center gap-3 border-t border-[#D1D5DB] pt-3'
              : `flex justify-center gap-4 ${isProfile ? 'mt-auto pt-1' : 'mt-3'}`
          }
        >
          {phone && (
            <a
              href={`tel:${phone}`}
              aria-label={`${name} लाई फोन गर्नुहोस्`}
              className={isCreator ? creatorSocialLinkClass : ''}
            >
              <FaPhoneAlt
                size={isCreator ? 16 : 20}
                className={isCreator ? '' : 'text-[#018378]'}
              />
            </a>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              aria-label={`${name} लाई इमेल पठाउनुहोस्`}
              className={isCreator ? creatorSocialLinkClass : ''}
            >
              <FaEnvelope
                size={isCreator ? 16 : 20}
                className={isCreator ? '' : 'text-[#018378]'}
              />
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} को LinkedIn प्रोफाइल खोल्नुहोस्`}
              className={isCreator ? creatorSocialLinkClass : ''}
            >
              <FaLinkedinIn
                size={isCreator ? 16 : 20}
                className={isCreator ? '' : 'text-[#018378]'}
              />
            </a>
          )}
          {instagram && (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} को Instagram प्रोफाइल खोल्नुहोस्`}
              className={isCreator ? creatorSocialLinkClass : ''}
            >
              <FaInstagram
                size={isCreator ? 16 : 20}
                className={isCreator ? '' : 'text-[#018378]'}
              />
            </a>
          )}
          {facebook && (
            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} को Facebook प्रोफाइल खोल्नुहोस्`}
              className={isCreator ? creatorSocialLinkClass : ''}
            >
              <FaFacebook
                size={isCreator ? 16 : 20}
                className={isCreator ? '' : 'text-[#018378]'}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default OurCard;
