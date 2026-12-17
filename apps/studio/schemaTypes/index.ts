import {aftercareType} from './documents/aftercareType'
import {artistType} from './documents/artistType'
import {faqType} from './documents/faqType'
import {portfolioItemType} from './documents/portfolioItemType'
import {serviceType} from './documents/services'
import {siteSettingsType} from './documents/siteSettingsType'
import {socialLinkType} from './documents/socialLinkType'
import {testimonialType} from './documents/testimonialType'
import {tattooStyleType} from './documents/tattooStyleType'

export const schemaTypes = [
  // documents
  artistType,
  siteSettingsType,
  tattooStyleType,
  portfolioItemType,
  serviceType,
  faqType,
  aftercareType,
  testimonialType,

  // objects
  socialLinkType,
]
