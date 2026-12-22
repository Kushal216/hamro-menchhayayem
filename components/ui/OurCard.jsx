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
    'inline-flex size-9 items-center justify-center rounded-full bg-app-bg text-text-secondary transition-colors hover:bg-brand-teal-tint hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange';

  return (
    <div className={`flex justify-center ${isStyledProfile ? 'h-full' : ''}`}>
      <div
        className={
          isStyledProfile
            ? `flex h-full w-full flex-col items-center rounded-md bg-surface p-6 text-center shadow-sm ${
                isCreator ? 'gap-6' : 'gap-3'
              }`
            : 'mt-3 rounded-2xl p-3 shadow-lg'
        }
      >
        <div
          className={`relative flex justify-center ${
            isStyledProfile
              ? 'overflow-hidden rounded-full border-2 border-brand-teal-tint'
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
              ? 'flex flex-wrap items-center justify-center gap-1 text-lg font-medium text-text-primary'
              : isProfile
                ? 'flex flex-wrap items-center justify-center gap-1 text-lg font-semibold text-text-primary'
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
              className={isCreator ? 'text-brand-accent' : ''}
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
              isStyledProfile ? 'text-sm text-brand-accent' : 'text-text-primary'
            }`}
          >
            {position}
          </div>
        )}

        <div
          className={
            isCreator
              ? 'flex w-full items-center justify-center gap-3 border-t border-border-subtle pt-3'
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
                className={isCreator ? '' : 'text-brand-accent'}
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
                className={isCreator ? '' : 'text-brand-accent'}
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
                className={isCreator ? '' : 'text-brand-accent'}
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
                className={isCreator ? '' : 'text-brand-accent'}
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
                className={isCreator ? '' : 'text-brand-accent'}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default OurCard;
