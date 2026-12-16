import type { APIRoute, GetStaticPaths } from 'astro';
import { resources } from '../../data/resources';

export const getStaticPaths = (() =>
  resources.map(({ slug, text }) => ({ params: { slug }, props: { text } }))
) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
