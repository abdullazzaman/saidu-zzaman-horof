import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  filterProjects,
  generateMailtoLink,
  formatResumeSummary
} from '../src/utils/portfolioUtils.ts';
import { PROJECTS, PERSONAL_DETAILS } from '../src/data/portfolioData.ts';

test('validateContactForm correctly identifies valid submission', () => {
  const result = validateContactForm({
    name: 'Sarah Connor',
    email: 'sarah@example.com',
    inquiryType: 'Freelance Project',
    message: 'Hello, I have an exciting web project to collaborate on.'
  });
  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('validateContactForm catches invalid inputs', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    inquiryType: 'Remote Role',
    message: 'Short'
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('filterProjects filters by category and search keyword', () => {
  const allProjects = filterProjects(PROJECTS, 'all');
  assert.equal(allProjects.length, PROJECTS.length);

  const webProjects = filterProjects(PROJECTS, 'web-development');
  assert.ok(webProjects.length >= 1);
  assert.ok(webProjects.every(p => p.category === 'web-development'));

  const searched = filterProjects(PROJECTS, 'all', 'Lumina');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'lumina-visual-kit');
});

test('generateMailtoLink generates encoded email link with correct target', () => {
  const link = generateMailtoLink('saiduzzamanhorof123@gmail.com', {
    name: 'Jane Doe',
    email: 'jane@test.com',
    inquiryType: 'Freelance Project',
    message: 'We would love to discuss a project with you.'
  });

  assert.ok(link.startsWith('mailto:saiduzzamanhorof123@gmail.com?'));
  assert.ok(link.includes(encodeURIComponent('Jane Doe')));
  assert.ok(link.includes(encodeURIComponent('Freelance Project')));
});

test('formatResumeSummary includes personal info and 4 service pillars', () => {
  const summary = formatResumeSummary(PERSONAL_DETAILS);
  assert.ok(summary.includes('Md. Saiduzzaman Horof'));
  assert.ok(summary.includes('saiduzzamanhorof123@gmail.com'));
  assert.ok(summary.includes('Social Media Management'));
  assert.ok(summary.includes('Graphic Design'));
  assert.ok(summary.includes('Web Development'));
  assert.ok(summary.includes('Content Writing'));
});
