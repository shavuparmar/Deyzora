import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  isValidPhone,
  isValidUrl,
  buildContactWhatsAppUrl,
  buildContactEmailUrl,
  buildPackageWhatsAppUrl,
  buildBudgetWhatsAppUrl,
  buildBudgetEmailUrl,
  buildCareerEmailUrl,
  buildCareerWhatsAppUrl,
} from '../src/utils/contactLinks.js';

test('Contact & Career Validators', () => {
  assert.equal(isValidEmail('client@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);

  assert.equal(isValidPhone('+91 98790 01603'), true);
  assert.equal(isValidPhone('12345'), false);

  assert.equal(isValidUrl('https://linkedin.com/in/deyzora'), true);
  assert.equal(isValidUrl('linkedin.com/in/deyzora'), true);
  assert.equal(isValidUrl('javascript:alert(1)'), false);
});

test('Contact Form WhatsApp and Email URL Generators', () => {
  const form = {
    name: 'Rahul Sharma',
    email: 'rahul@company.com',
    phone: '+91 98790 01603',
    service: 'Custom Website Development',
    budget: '₹3,000–₹5,000',
    description: 'Need a 5-page responsive business website.',
  };

  const wa = buildContactWhatsAppUrl(form);
  assert.ok(wa.startsWith('https://wa.me/919879001603?text='));
  const decodedWa = decodeURIComponent(wa.split('text=')[1]);
  assert.ok(decodedWa.includes('Name: Rahul Sharma'));
  assert.ok(decodedWa.includes('Email: rahul@company.com'));
  assert.ok(decodedWa.includes('Service: Custom Website Development'));
  assert.ok(decodedWa.includes('Budget: ₹3,000–₹5,000'));

  const mailto = buildContactEmailUrl(form);
  assert.ok(mailto.startsWith('mailto:deyzorainfotech@gmail.com?subject='));
  assert.ok(decodeURIComponent(mailto).includes('Custom Website Development Enquiry - Rahul Sharma'));
});

test('Package WhatsApp & Custom Budget WhatsApp/Email URL Generators', () => {
  const pkgUrl = buildPackageWhatsAppUrl({
    packageName: 'WordPress Starter',
    startingPrice: '₹2,499',
  });
  const decodedPkg = decodeURIComponent(pkgUrl.split('text=')[1]);
  assert.ok(decodedPkg.includes('Package: WordPress Starter'));
  assert.ok(decodedPkg.includes('Starting Price: ₹2,499'));

  const budgetData = {
    name: 'Aarav',
    phone: '9879001603',
    service: 'Student / Personal Portfolio',
    budget: 'Under ₹1,500',
    requirements: 'One-page student portfolio with resume link.',
  };

  const budgetWa = buildBudgetWhatsAppUrl(budgetData);
  const decodedBudgetWa = decodeURIComponent(budgetWa.split('text=')[1]);
  assert.ok(decodedBudgetWa.includes('Budget Range: Under ₹1,500'));
  assert.ok(decodedBudgetWa.includes('Name: Aarav'));

  const budgetMail = buildBudgetEmailUrl(budgetData);
  assert.ok(budgetMail.startsWith('mailto:deyzorainfotech@gmail.com?subject='));
  assert.ok(decodeURIComponent(budgetMail).includes('Custom Budget Enquiry (Under ₹1,500) - Aarav'));
});

test('Careers Email & WhatsApp Application URL Generators', () => {
  const appData = {
    fullName: 'Priya Patel',
    email: 'priya@example.com',
    phone: '9879001603',
    position: 'Business Development Executive (BDE)',
    experience: 'Fresher / Student (0–1 Years)',
    skills: 'Communication, Lead Generation',
    portfolioUrl: 'https://linkedin.com/in/priya',
    introduction: 'Interested in helping small businesses launch websites.',
    resumeFileName: 'priya-resume.pdf',
  };

  const mailto = buildCareerEmailUrl(appData);
  assert.ok(mailto.startsWith('mailto:deyzorainfotech@gmail.com?subject='));
  assert.ok(
    decodeURIComponent(mailto).includes(
      'Job Application – Business Development Executive (BDE) – Priya Patel'
    )
  );

  const wa = buildCareerWhatsAppUrl(appData);
  assert.ok(wa.startsWith('https://wa.me/919879001603?text='));
  assert.ok(decodeURIComponent(wa).includes('priya-resume.pdf'));
});
