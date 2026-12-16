// Spelling and small words, applied to every US sample after its own table.
const both = (au, us) => [
  [new RegExp(`\\b${au}`, 'g'), us],
  [new RegExp(`\\b${au[0].toUpperCase()}${au.slice(1)}`, 'g'), us[0].toUpperCase() + us.slice(1)],
]
export const WORDS = [
  [/lang="en-AU"/g, 'lang="en-US"'],
  [/\bf-suburb/g, 'f-city'],
  ...both('suburbs', 'cities'), ...both('suburb', 'city'),
  ...both('enquiries', 'inquiries'), ...both('enquiry', 'inquiry'),
  ...both('licence', 'license'), ...both('colour', 'color'), ...both('labour', 'labor'),
  ...both('tyre', 'tire'), ...both('metre', 'meter'), ...both('centre', 'center'),
  ...both('grey', 'gray'), ...both('neighbour', 'neighbor'), ...both('itemised', 'itemized'),
  ...both('organis', 'organiz'), ...both('recognis', 'recogniz'), ...both('mould', 'mold'),
  ...both('favourite', 'favorite'), ...both('aluminium', 'aluminum'), ...both('cheque', 'check'),
  ...both('kerb', 'curb'), ...both('programme', 'program'), ...both('whilst', 'while'),
]

// Anything here in a finished US page stops the build.
const word = (list, why) => [new RegExp(`(?<![\\w-])(?:${list})(?![\\w-])`, 'gi'), why]
export const BANNED = [
  [/\b04\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/g, 'Australian mobile number'],
  [/\+61/g, 'Australian country code'],
  [/\b1[38]00[\s-]\d{3}[\s-]?\d{3}\b/g, 'Australian service number'],
  [/en-AU|\bAUD\b|\.gov\.au|\.com\.au/g, 'Australian code or web address'],
  word('australian?s?|aussie|queensland|nsw|qld|victoria|tasmania|gold coast|brisbane|sydney|melbourne|canberra|adelaide|perth|geelong|newcastle|wollongong|hobart', 'Australian place'),
  word('abn|gst|acn|accc|qbcc|csiro|suncorp|afra|swms|ccaa|fair trading|worksafe|colorbond|bunnings', 'Australian body or brand'),
  word("logbooks?|utes?|rego|roadworthy|rwc|suburbs?|skip bins?|tradies?|postcodes?|arvo|servo|spanners?|removalists?|redbacks?|kookaburras?|magpies?|cavoodles?|spoodles?|groodles?|kelp(?:y|ies)|staff(?:y|ies)|gumboots?|hi-?vis|verge|bitumen|crossovers?|letterbox(?:es)?|car ?parks?|hoists?|gearbox(?:es)?|benchtops?|skirting(?: boards?)?|roof void|whitegoods|doonas?|wardrobes?|granny flats?|footpaths?|driveway crossings?|stumps?|weatherboards?|gyprock|concreters?|concreting", 'Australian word'),
  [/\b(?:colour|favourite|licence|enquir|neighbour|tyre|kerb|grey|metres?\b|centre|labour|mould|organis|recognis|aluminium|itemised|stabiliser|fibreglass|cheque)/gi, 'Australian spelling'],
  [/\d\s?(?:kg|km|cm|mm|m²|m2|m³|m3|MPa|°C)(?![\w])/g, 'metric unit'],
  [/\d\s?(?:kilos?|kilometres?|litres?|square metres?|cubic metres?|degrees C)\b/gi, 'metric unit'],
]
