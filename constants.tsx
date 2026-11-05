
import React from 'react';
import type { SocialLink, Article, Paper, Project } from './types';

const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const SubstackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24l10.54-7.532L22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
  </svg>
);

const GitHubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const ScholarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  </svg>
);

export const SCHOLAR_URL = 'https://scholar.google.com/citations?user=OrSPeVsAAAAJ';

const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
    </svg>
);

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'X', url: 'https://x.com/ruidiaox', icon: <XIcon className="h-9 w-9 text-[#8B5A2B]" /> },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/ruidiao', icon: <LinkedInIcon className="h-9 w-9 text-[#8B5A2B]" /> },
  { name: 'GitHub', url: 'https://github.com/diaorui', icon: <GitHubIcon className="h-9 w-9 text-[#8B5A2B]" /> },
  { name: 'Substack', url: 'https://ruidiao.substack.com', icon: <SubstackIcon className="h-9 w-9 text-[#8B5A2B]" /> },
  { name: 'Google Scholar', url: SCHOLAR_URL, icon: <ScholarIcon className="h-9 w-9 text-[#8B5A2B]" /> },
];

export const PAPERS: Paper[] = [
  {
    title: 'Counterexamples for BFGS-type methods under arbitrary strong Wolfe constants',
    authors: 'Sole author',
    venue: 'arXiv:2609.09686, 2026',
    url: 'https://arxiv.org/abs/2609.09686',
    links: [
      { url: 'https://github.com/diaorui/bfgs-wolfe-counterexample', label: 'Code' },
    ],
  },
  {
    title: 'Complexity analysis and algorithm design of pooling problem',
    authors: 'with Yu-Hong Dai and Kai Fu',
    venue: 'Journal of the Operations Research Society of China, 2018',
    url: 'https://doi.org/10.1007/s40305-018-0193-7',
  },
  {
    title: 'A new fully polynomial time approximation scheme for the interval subset sum problem',
    authors: 'with Ya-Feng Liu and Yu-Hong Dai',
    venue: 'Journal of Global Optimization, 2017',
    url: 'https://doi.org/10.1007/s10898-017-0514-0',
  },
  {
    title: 'An efficient inexact Newton-CG algorithm for the smallest enclosing ball problem of large dimensions',
    authors: 'with Ya-Feng Liu, Feng Ye, and Hongwei Liu',
    venue: 'Journal of the Operations Research Society of China, 2016',
    url: 'https://doi.org/10.1007/s40305-015-0097-8',
  },
];

export const ARTICLES: Article[] = [
  {
    title: 'Why I Left Google',
    description: 'Building a Life, Not Just Software. My personal story on transitioning from a decade at Google to a new chapter focused on freedom, curiosity, and craft.',
    url: 'https://ruidiao.substack.com/p/why-i-left-google?r=j5yr6&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true',
  },
  {
    title: "The AI War Isn't About the Bombs. It's About the Railroads.",
    description: "Why AI supremacy won't be won by the best model, but by who controls the data, chips, and distribution. Google's decade of infrastructure investments might be unbeatable.",
    url: 'https://ruidiao.substack.com/p/the-ai-war-isnt-about-the-bombs-its?r=j5yr6&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Bibliorecs',
    description: 'Personalized book recommendation engine and library account manager built on the Bibliocommons library catalog API. Supports Santa Clara City/County, San Jose, Sunnyvale, and Palo Alto libraries.',
    tech: ['Python', 'Flask', 'model2vec', 'Bibliocommons API'],
    primaryLink: { url: 'https://github.com/diaorui/bibliorecs', label: 'GitHub' },
  },
  {
    title: 'KidDeck',
    description: 'Plugin-based controller for kids\' media. Audio stories, YouTube casting, alarms — all controllable from your phone browser.',
    tech: ['Python', 'FastAPI', 'SSH', 'Chromecast', 'Deno'],
    primaryLink: { url: 'https://github.com/diaorui/kid-deck', label: 'GitHub' },
  },
  {
    title: 'PeekDeck',
    description: 'A flexible dashboard generator that transforms YAML configurations into beautiful, static HTML dashboards. Monitor crypto prices, AI news, and more.',
    tech: ['Python', 'Jinja2', 'GitHub Actions', 'YAML'],
    primaryLink: { url: 'https://peekdeck.ruidiao.dev', label: 'View Dashboard' },
    links: [
      { url: 'https://github.com/diaorui/peek-deck', label: 'GitHub' },
    ],
  },
  {
    title: 'EventSync',
    description: (
      <>
        Automatically syncs local <a href="https://lu.ma" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">Luma</a> events to Google Calendar based on location and category. Select a region on a map, choose event categories (AI, Tech, Arts, etc.), and get a dedicated calendar that updates regularly.
      </>
    ),
    tech: ['Google Apps Script', 'Google Sheets', 'OAuth 2.0', 'Static HTML'],
    primaryLink: { url: 'https://eventsync.ruidiao.dev', label: 'Create Calendar' },
    links: [
      { url: 'https://github.com/diaorui/event-sync', label: 'GitHub' },
      { url: 'https://calendar.google.com/calendar/u/0?cid=OWRiNDRjYTA0NGUwM2JjOTA2ZGQ3YzVmMWIwY2Y4MTRmNjliMDc4MGY2Mzc2M2I4ODEwZGIwNjdkY2VjNGM4YkBncm91cC5jYWxlbmRhci5nb29nbGUuY29t', label: 'Example: SV AI Events' },
    ],
  },
  {
    title: 'QuoteSearch',
    description: 'A serverless, private, semantic search engine for over 400,000 quotes. Embeddings are precomputed offline with model2vec; search runs entirely in your browser with a tiny static model — no server, no data leaves your device.',
    tech: ['Web AI', 'model2vec', 'Web Worker', 'Tailwind CSS'],
    primaryLink: { url: 'https://huggingface.co/spaces/ruidiao/QuoteSearch', label: 'Try It' },
    links: [
      { url: 'https://ruidiao.substack.com/p/i-built-a-serverless-ai-search-engine?r=j5yr6&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true', label: 'Read the Story' },
    ],
  },
];
