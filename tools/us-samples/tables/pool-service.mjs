// Scottsdale and the East Valley, Arizona. Kingfisher Pool Care is a made-up business.
// The water footage shows no place, so it stays.
export default {
  source: 'showcase-pool-care.html',
  phone: '(480) 555-0118',
  swaps: [
    // An American number is longer: smaller name and number on phones, so the name stays on one line.
    ['.top .tel{font-weight:800;text-decoration:none;white-space:nowrap}', '.top .tel{font-weight:800;text-decoration:none;white-space:nowrap}\n@media (max-width:413px){.logo{font-size:clamp(16px,4.75vw,19px)}.top .tel{font-size:clamp(15px,4.2vw,17px)}}'],
    ['<title>Kingfisher Pool Care</title>', '<title>Pool Service, Scottsdale AZ | Kingfisher Pool Care (sample)</title>'],
    ['Weekly pool cleaning and water balancing across the southern Gold Coast.', 'Weekly pool cleaning and water balancing in Scottsdale and the East Valley.'],
    ['No call-out fee inside the service area. Chemicals are itemised on the invoice, so you can see what went in.', 'No trip charge inside the service area. Chemicals are itemized on the invoice, so you can see what went in.'],
    ['<div class="price">$65<small>per visit</small></div>', '<div class="price">$145<small>per month</small></div>'],
    ['<div class="price">from $280<small>quoted on sight</small></div>', '<div class="price">from $350<small>quoted on sight</small></div>'],
    ['Pump, filter, chlorinator cell and timer looked over', 'Pump, filter, salt cell and timer looked over'],
    ['Chlorine, pH, alkalinity, stabiliser and salt, tested at the pool.', 'Chlorine, pH, alkalinity, stabilizer and salt, tested at the pool.'],
    ['filter pressure read, chlorinator cell and timer looked at.', 'filter pressure read, salt cell and timer looked at.'],
    ['<dd>4,200 ppm</dd>', '<dd>3,200 ppm</dd>'],
    ['<span class="eg">Example suburbs</span>', '<span class="eg">Example service area</span>'],
    ['<li>Burleigh Heads</li> … <li>Tallebudgera</li>', '<li>Scottsdale</li><li>Paradise Valley</li><li>Arcadia</li><li>Tempe</li><li>Mesa</li><li>Chandler</li><li>Gilbert</li><li>Ahwatukee</li>'],
    ['I just need side access and the dog inside.', 'I just need the side gate unlocked and the dog inside.'],
    ['Weekly cleaning runs week to week and you can pause it over winter.', 'Weekly service runs month to month, and you can stop any time.'],
    ['Salt, mineral or chlorine pool?</summary><p>All three. Tell me which', 'Salt or chlorine pool?</summary><p>Both. Tell me which'],
    ['An invoice by text after each visit, paid by bank transfer or card.', 'One invoice a month by text, paid by card or check.'],
    ['Send the suburb and the type of pool.', 'Send your ZIP code and the type of pool.'],
    ['<label>Mobile<input', '<label>Cell<input'],
    ['<label>Suburb<input name="suburb" autocomplete="address-level2">', '<label>ZIP code<input name="zip" inputmode="numeric" autocomplete="postal-code">'],
    ['<option>Salt water</option><option>Mineral</option><option>Liquid chlorine</option>', '<option>Salt water</option><option>Chlorine</option>'],
    ['Kingfisher Pool Care</b> is a sample business.', 'Kingfisher Pool Care</b> is a made-up business.'],
  ],
  banned: [[/\b(?:mineral|chlorinator|call-out|burleigh|currumbin|miami)\b/gi, 'Australian pool word']],
}
