// Every line here has a source in ../docs/03-olo.md. Change the source first, then the copy.
const site = 'https://www.onosys.com'

export const menu = [
  { name: 'Solutions', links: [
    ['Online ordering', `${site}/solutions/ordering`], ['Marketplace', `${site}/solutions/marketplace`],
    ['Call center', `${site}/solutions/call-center-technology`], ['Catering', `${site}/solutions/catering-service-management`],
    ['Partners and integrations', `${site}/partners`] ] },
  { name: 'Resources', links: [
    ['Blog', `${site}/faq`], ['News', `${site}/news`], ['Reviews', `${site}/#REVIEWS`], ['Onosys in action', `${site}/onosys-in-action`] ] },
  { name: 'Company', links: [ ['About', `${site}/about-us`], ['Careers', `${site}/careers`], ['Contact', `${site}/contact-us`] ] },
]

export const team = [
  { name: 'Chris Anderle', role: 'CEO and President', photo: '/team/chris-anderle.jpg' },
  { name: 'Ryan Younker', role: 'Chief Technology Officer', photo: '/team/ryan-younker.jpg' },
]

export const stages = [
  ['Before launch', 'Your onboarding team plans the launch with you and connects your POS, loyalty, payments and gift cards.'],
  ['The first weeks', 'We train your staff and stay close while they get used to the new system.'],
  ['Every day after', 'Client success and our developers answer questions and fix problems, at no extra cost.'],
]

export const customers = [
  ['Winking Lizard Tavern', 'Hears far less from its restaurants about problems with online orders.'],
  ['Chop Stop', 'Updates menus and prices in one place, after a launch without trouble.'],
  ['Pizza Ranch', 'Got 25% more online orders across more than 220 locations.'],
]

export const rows = [
  ['Support', 'Client success and developers, at no extra cost', 'Starts in the Olo Help Center'],
  ['Restaurants', 'Brands with 10 to 1,500 locations', '800+ brands, about 90,000 locations'],
  ['Look and feel', 'Designed around your brand', 'You style it yourself with free tools'],
  ['Pricing', 'No added transaction fees', 'Some plans charge for orders above a monthly limit'],
  ['Guest app', 'Your own ordering only', 'Your own, plus the shared Olo App'],
  ['Reservations', 'Not part of Onosys', 'Olo Host'],
]

export const oloFits = [
  'You want payments, marketing and reservations from the same company.',
  'You want your menu in an app guests share with other restaurants.',
  'You want a very large network, with about 90,000 locations.',
]

export const sizes = ['Fewer than 10', '10 to 49', '50 to 199', '200 to 499', '500 or more']
export const legal = [['Privacy policy', `${site}/privacy-policy`], ['Terms and conditions', `${site}/terms-and-conditions-of-use`]]
