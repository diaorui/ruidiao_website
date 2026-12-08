import { renderToStaticMarkup } from 'react-dom/server';
import type React from 'react';
import { ARTICLES, PAPERS, PROJECTS, SOCIAL_LINKS } from './constants';

export const SITE_URL = 'https://ruidiao.dev/';

const PERSON_ID = `${SITE_URL}#person`;
const WEBSITE_ID = `${SITE_URL}#website`;

const PROFILE = {
  name: 'Rui Diao',
  givenName: 'Rui',
  familyName: 'Diao',
  jobTitle: 'Indie Creator',
  description:
    'Ph.D. in mathematical optimization from the Chinese Academy of Sciences (2014), advised by Yu-Hong Dai. Former Senior Staff Software Engineer at Google, now an indie creator building AI-powered tools focused on privacy and user empowerment.',
  // Profiles that identify the same person but are not shown as icons on the page.
  extraSameAs: ['https://huggingface.co/ruidiao'],
  knowsAbout: [
    'Mathematical Optimization',
    'Quasi-Newton Methods',
    'Operations Research',
    'Software Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'Privacy',
    'Web Development',
  ],
};

const decodeEntities = (s: string) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const toPlainText = (node: string | React.ReactNode): string =>
  typeof node === 'string' ? node : decodeEntities(renderToStaticMarkup(node).replace(/<[^>]+>/g, ''));

// "with Ya-Feng Liu, Feng Ye, and Hongwei Liu" -> ["Ya-Feng Liu", "Feng Ye", "Hongwei Liu"]
const coauthors = (authors: string): string[] =>
  authors.startsWith('with ')
    ? authors
        .slice('with '.length)
        .split(/,\s*(?:and\s+)?|\s+and\s+/)
        .map((name) => name.trim())
        .filter(Boolean)
    : [];

const yearOf = (venue: string) => venue.match(/(\d{4})\s*$/)?.[1];

export const buildStructuredData = (dateModified: string) => {
  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PROFILE.name,
    givenName: PROFILE.givenName,
    familyName: PROFILE.familyName,
    url: SITE_URL,
    image: `${SITE_URL}avatar.png`,
    jobTitle: PROFILE.jobTitle,
    description: PROFILE.description,
    sameAs: [...SOCIAL_LINKS.map((link) => link.url), ...PROFILE.extraSameAs],
    knowsAbout: PROFILE.knowsAbout,
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Chinese Academy of Sciences' },
      { '@type': 'Organization', name: 'Google' },
    ],
  };

  const papers = PAPERS.map((paper) => {
    const venueName = paper.venue.replace(/,\s*\d{4}\s*$/, '');
    const doi = paper.url.match(/doi\.org\/(.+)$/)?.[1];
    return {
      '@type': 'ScholarlyArticle',
      headline: paper.title,
      name: paper.title,
      url: paper.url,
      datePublished: yearOf(paper.venue),
      author: [{ '@id': PERSON_ID }, ...coauthors(paper.authors).map((name) => ({ '@type': 'Person', name }))],
      ...(doi
        ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: doi }, isPartOf: { '@type': 'Periodical', name: venueName } }
        : { identifier: venueName }),
    };
  });

  const articles = ARTICLES.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url: article.url,
    mainEntityOfPage: article.url,
    datePublished: article.datePublished,
    author: { '@id': PERSON_ID },
  }));

  const projects = PROJECTS.map((project) => {
    const allLinks = [project.primaryLink, ...(project.links ?? [])];
    const repo = allLinks.find((link) => /github\.com|huggingface\.co/.test(link.url))?.url;
    return {
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: toPlainText(project.description),
      url: project.primaryLink.url,
      ...(repo ? { codeRepository: repo } : {}),
      keywords: project.tech.join(', '),
      author: { '@id': PERSON_ID },
    };
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}#profilepage`,
        url: SITE_URL,
        name: 'Rui Diao - Indie Creator & Ex-Google Engineer',
        dateModified,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        hasPart: [...papers, ...articles, ...projects],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'Rui Diao',
        description: 'Personal website of Rui Diao, indie creator and former Google engineer',
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
      },
      person,
    ],
  };
};

export const buildLlmsTxt = (): string => {
  const sameAs = [...SOCIAL_LINKS.map((link) => ({ name: link.name, url: link.url })), { name: 'Hugging Face', url: PROFILE.extraSameAs[0] }];
  return [
    '# Rui Diao',
    '',
    `> ${PROFILE.description}`,
    '',
    `Personal website: ${SITE_URL}`,
    '',
    '## Profiles',
    '',
    ...sameAs.map((link) => `- [${link.name}](${link.url})`),
    '',
    '## Research',
    '',
    ...PAPERS.map((paper) => `- [${paper.title}](${paper.url}): ${paper.authors}. ${paper.venue}.`),
    '',
    '## Writings',
    '',
    ...ARTICLES.map((article) => `- [${article.title}](${article.url}) (${article.datePublished}): ${article.description}`),
    '',
    '## Projects',
    '',
    ...PROJECTS.map(
      (project) => `- [${project.title}](${project.primaryLink.url}): ${toPlainText(project.description)} Built with ${project.tech.join(', ')}.`,
    ),
    '',
  ].join('\n');
};
