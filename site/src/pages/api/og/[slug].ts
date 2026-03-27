import type { APIRoute } from 'astro';
import { ImageResponse } from '@vercel/og';
import React from 'react';
import { getBlogPostBySlug, getWorkshopBySlug } from '../../../lib/sanity';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const { slug } = params;

  let title = 'IVX Studio';
  let subtitle = 'AI in Architecture Workshops';
  let tag = 'AI in Architecture';

  if (slug && slug !== 'home') {
    try {
      const post = await getBlogPostBySlug(slug);
      if (post) {
        title = post.title;
        subtitle = post.excerpt || subtitle;
        tag = 'Insight';
      } else {
        const workshop = await getWorkshopBySlug(slug);
        if (workshop) {
          title = workshop.title;
          subtitle = workshop.excerpt || subtitle;
          tag = 'Workshop';
        }
      }
    } catch {
      // Fall back to defaults
    }
  }

  const truncTitle = title.length > 60 ? title.slice(0, 57) + '…' : title;
  const truncSub = subtitle.length > 100 ? subtitle.slice(0, 97) + '…' : subtitle;

  const image = new ImageResponse(
    React.createElement(
      'div',
      {
        style: {
          width: '1200px',
          height: '630px',
          background: '#1F2A44',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          position: 'relative',
          fontFamily: 'Georgia, serif',
        },
      },
      // Top bar
      React.createElement('div', {
        style: { width: '100%', height: '2px', background: 'linear-gradient(to right, transparent, #A38C5E 20%, #A38C5E 80%, transparent)', opacity: 0.7 },
      }),
      // Content
      React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', gap: '20px', paddingTop: '24px', paddingBottom: '24px' } },
        // Tag
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
          React.createElement('div', { style: { width: '32px', height: '1px', background: '#A38C5E' } }),
          React.createElement('span', { style: { color: '#A38C5E', fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'monospace' } }, tag),
        ),
        // Title
        React.createElement(
          'h1',
          { style: { color: '#F5F3EF', fontSize: truncTitle.length > 40 ? '48px' : '58px', fontWeight: 400, lineHeight: 1.15, margin: 0, maxWidth: '900px' } },
          truncTitle
        ),
        // Subtitle
        truncSub !== 'AI in Architecture Workshops' && React.createElement(
          'p',
          { style: { color: '#A9A9A9', fontSize: '20px', lineHeight: 1.6, margin: 0, maxWidth: '800px', fontFamily: 'sans-serif', fontWeight: 400 } },
          truncSub
        ),
        // Clay tag
        React.createElement(
          'div',
          { style: { display: 'flex', marginTop: '8px' } },
          React.createElement(
            'span',
            { style: { background: '#C9A28C22', color: '#C9A28C', border: '1px solid #C9A28C44', borderRadius: '2px', padding: '6px 14px', fontSize: '13px', letterSpacing: '0.1em', fontFamily: 'monospace' } },
            'ivxstudio.com'
          )
        )
      ),
      // Bottom row
      React.createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
        React.createElement(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
          // X logo
          React.createElement(
            'svg',
            { width: 24, height: 24, viewBox: '0 0 28 28', fill: 'none' },
            React.createElement('line', { x1: 2, y1: 2, x2: 26, y2: 26, stroke: '#A38C5E', strokeWidth: 2.5, strokeLinecap: 'round' }),
            React.createElement('line', { x1: 26, y1: 2, x2: 2, y2: 26, stroke: '#A38C5E', strokeWidth: 2.5, strokeLinecap: 'round' })
          ),
          React.createElement('span', { style: { color: '#F5F3EF', fontSize: '15px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'sans-serif' } }, 'IVX Studio'),
        ),
        React.createElement('span', { style: { color: '#A9A9A9', fontSize: '14px', fontFamily: 'sans-serif' } }, 'Iva Vukovic'),
      ),
    ),
    { width: 1200, height: 630 }
  );

  return image;
};
