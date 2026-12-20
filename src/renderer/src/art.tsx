import type { CSSProperties, ReactNode } from 'react'
import { RANKS, type Rank } from '../../shared/ranks'
import { CODE_START_MS, SEGMENT_MS } from './rankTiming'

// Own flat pictures on a 32 grid: two tones of one colour each, light from the top left.
// The markup is constant and ours, never text from a learner or a file.
const ICONS = {
  dark:
    '<path fill="#8d8ae8" d="M25 22A13 13 0 0 1 11 3a14 14 0 1 0 18 18z"/><path fill="#ffc85b" d="m22 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
  light:
    '<circle cx="16" cy="16" r="8" fill="#ffb632"/><path stroke="#ee9624" stroke-width="3" stroke-linecap="round" d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2"/>',
  system:
    '<path stroke="#8e9da8" stroke-linecap="round" stroke-width="3" d="M16 22v6m-6 0h12"/><rect x="2" y="4" width="28" height="20" rx="4" fill="#548dcc"/><path fill="#91caf6" d="M5 7h15L9 21H5z"/>',
  download:
    '<path d="M16 3v16m-7-7 7 7 7-7" fill="none" stroke="#44b49e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20v5q0 3 3 3h18q3 0 3-3v-5" fill="none" stroke="#619be6" stroke-width="4" stroke-linecap="round"/>',
  book:
    '<path fill="#7cc4f2" d="M3 7q7-3 13 1v19q-6-4-13-1z"/><path fill="#3f96d6" d="M29 7q-7-3-13 1v19q6-4 13-1z"/>',
  solved:
    '<rect x="3" y="5" width="26" height="24" rx="6" fill="#30977c"/><rect x="3" y="3" width="26" height="22" rx="6" fill="#5ed5a5"/><path d="m9 14 5 5 9-10" fill="none" stroke="#154639" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
  puzzle:
    '<path fill="#86cf5b" d="M4 11h6.500a4.200 4.200 0 1 1 8 0H25v6.500a4.200 4.200 0 1 1 0 8V29H4z"/><path fill="#5ba636" d="M4 25h21v4H4z"/>',
  cards:
    '<rect x="10" y="3" width="17" height="21" rx="3" fill="#d9701f" transform="rotate(10 18 14)"/><rect x="5" y="7" width="17" height="21" rx="3" fill="#ffa95c"/><path d="m9.500 17.500 3 3 5.500-6" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  shelf:
    '<rect x="4" y="5" width="7" height="20" rx="1.500" fill="#f2736b"/><rect x="12" y="8" width="6" height="17" rx="1.500" fill="#ffd257"/><rect x="19.500" y="6" width="6.500" height="19" rx="1.500" fill="#52c3bd" transform="rotate(-9 23 25)"/><rect x="2" y="25" width="28" height="3.500" rx="1.700" fill="#a0734f"/>',
  flame:
    '<path fill="#ff8a3d" d="M17 2c1 6 9 9 9 17a10 10 0 0 1-20 0c0-4 2-6 4-9 1 3 2 4 3 4 2-3 1-8 4-12z"/><path fill="#ffd257" d="M16 16c1 3 5 4 5 8a5 5 0 0 1-10 0c0-3 4-4 5-8z"/>',
  medal:
    '<path fill="#e5574f" d="M8 2h6l4 10h-6z"/><path fill="#f58b84" d="M24 2h-6l-4 10h6z"/><circle cx="16" cy="20" r="9.500" fill="#f2b632"/><circle cx="16" cy="20" r="6.500" fill="#ffd867"/><path d="m13 20 2.200 2.300 4-4.500" stroke="#a8740b" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  exam:
    '<rect x="4" y="4" width="20" height="26" rx="3" fill="#a0734f"/><rect x="7" y="7.500" width="14" height="19.500" rx="1.500" fill="#fff6e6"/><rect x="10" y="2" width="8" height="5" rx="2" fill="#a9b2b5"/><path d="m9.500 12.500 1.600 1.600 2.800-3M9.500 19l1.600 1.600 2.800-3" stroke="#30977c" stroke-width="1.900" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 12.500h3M16 19h2" stroke="#c9b9a6" stroke-width="1.900" stroke-linecap="round"/><circle cx="24" cy="23" r="6.500" fill="#e5574f"/><path d="M24 19.800v3.400l2.200 1.300" stroke="#fff" stroke-width="1.900" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  variables:
    '<path fill="#ffd867" d="m16 3 12 6-12 6L4 9z"/><path fill="#f2b632" d="M4 10.500 15.200 16v13L4 23.500z"/><path fill="#d2931a" d="M28 10.500 16.800 16v13L28 23.500z"/>',
  conditions:
    '<path d="M16 29V18L7 10V5M16 18l9-8V5" stroke="#f2736b" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="6" r="4" fill="#ffaaa4"/><circle cx="25" cy="6" r="4" fill="#c9453d"/>',
  loops:
    '<path d="M26 16a10 10 0 1 1-3.500-7.600" stroke="#52c3bd" stroke-width="5" fill="none" stroke-linecap="round"/><path fill="#8be3dd" d="M28.500 3v10.500H18z"/>',
  functions:
    '<rect x="3" y="3" width="26" height="26" rx="6" fill="#4b8fe0"/><path d="M20.500 8.500c-3.500-1.500-5 .5-5.400 3l-1.600 9.500c-.4 2.400-2 3-4 2.200M10.500 14.500h8" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round"/>',
  lists:
    '<rect x="3" y="4" width="26" height="7" rx="2" fill="#a5dd81"/><rect x="3" y="12.500" width="26" height="7" rx="2" fill="#77c24c"/><rect x="3" y="21" width="26" height="7" rx="2" fill="#4f9a2c"/>',
  python:
    '<rect x="3" y="3" width="26" height="26" rx="6" fill="#3f84c9"/><text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="14" fill="#fff">Py</text>',
  javascript:
    '<rect x="3" y="3" width="26" height="26" rx="6" fill="#c99a12"/><text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="14" fill="#fff">JS</text>',
  lean:
    '<rect x="3" y="3" width="26" height="26" rx="6" fill="#3a9d73"/><text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="14" fill="#fff">λ</text>',
  maths:
    '<rect x="3" y="3" width="26" height="26" rx="6" fill="#d1574f"/><text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="14" fill="#fff">∑</text>',
  understand:
    '<path fill="#ffd867" d="M16 3a9 9 0 0 1 5 16.500V23H11v-3.500A9 9 0 0 1 16 3z"/><rect x="11.500" y="24.500" width="9" height="4.500" rx="2" fill="#a9b2b5"/>',
  predict:
    '<circle cx="16" cy="16" r="13" fill="#52c3bd"/><path d="M12.500 12.500a3.600 3.600 0 1 1 5.500 3c-1.300.800-2 1.500-2 3" stroke="#fff" stroke-width="2.900" fill="none" stroke-linecap="round"/><circle cx="16" cy="22.800" r="1.800" fill="#fff"/>',
  write:
    '<path fill="#ffa95c" d="M20 5l7 7-14.500 14.500-7-7z"/><path fill="#f3dcc0" d="m5.500 19.500 7 7L3 29z"/><path fill="#f2736b" d="m20 5 2-2q2-1 4 1l2 2q2 2 1 4l-2 2z"/>',
  bit:
    '<rect x="9" y="9" width="14" height="14" rx="3" fill="#ffd23f"/><path d="M14 13.5l2.500-1.500v8" stroke="#14191c" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  byte:
    '<rect x="3" y="9.5" width="5.6" height="5.6" rx="1.3" fill="#ffd23f"/><rect x="9.8" y="9.5" width="5.6" height="5.6" rx="1.3" fill="#4d565a"/><rect x="16.6" y="9.5" width="5.6" height="5.6" rx="1.3" fill="#ffd23f"/><rect x="23.4" y="9.5" width="5.6" height="5.6" rx="1.3" fill="#ffd23f"/><rect x="3" y="16.3" width="5.6" height="5.6" rx="1.3" fill="#4d565a"/><rect x="9.8" y="16.3" width="5.6" height="5.6" rx="1.3" fill="#ffd23f"/><rect x="16.6" y="16.3" width="5.6" height="5.6" rx="1.3" fill="#4d565a"/><rect x="23.4" y="16.3" width="5.6" height="5.6" rx="1.3" fill="#4d565a"/>',
  list:
    '<path d="M6 8H3v16h3M26 8h3v16h-3" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="7" y="12" width="5" height="8" rx="1.500" fill="#4fc3c0"/><rect x="13.5" y="12" width="5" height="8" rx="1.500" fill="#77c24c"/><rect x="20" y="12" width="5" height="8" rx="1.500" fill="#ff8a3d"/>',
  tree:
    '<path d="M16 7 8 16 4 25M8 16l4 9M16 7l8 9" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="7" r="4.2" fill="#77c24c"/><circle cx="8" cy="16" r="3.6" fill="#4fc3c0"/><circle cx="24" cy="16" r="3.6" fill="#4fc3c0"/><circle cx="4" cy="25.5" r="3" fill="#ffd23f"/><circle cx="12" cy="25.5" r="3" fill="#ffd23f"/>',
  graph:
    '<path d="M7 8 24 7 27 20 14 26 4 19 7 8 14 26 24 7" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="8" r="4" fill="#ff8a3d"/><circle cx="24" cy="7" r="3.6" fill="#4fc3c0"/><circle cx="27" cy="20" r="4" fill="#4b8fe0"/><circle cx="14" cy="26" r="4" fill="#77c24c"/><circle cx="4" cy="19" r="3.4" fill="#f2736b"/>',
  neuron:
    '<path d="M4 6 15 15M3 16h12M4 26l11-9" stroke="#a9b2b5" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 16h9M25.5 12.5 29 16l-3.500 3.500" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4.5" cy="6" r="3.6" fill="#4fc3c0"/><circle cx="4" cy="16" r="3.6" fill="#77c24c"/><circle cx="4.5" cy="26" r="3.6" fill="#4b8fe0"/><circle cx="16" cy="16" r="7.5" fill="#ffd23f"/><path d="M13.5 18.5c2.500 0 2.500-5 5-5" stroke="#14191c" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  recursion:
    '<rect x="2" y="3" width="28" height="26" rx="4" fill="#3f7fd0"/><rect x="6" y="8" width="20" height="18" rx="3" fill="#79b4f2"/><rect x="10" y="13" width="12" height="10" rx="2.5" fill="#ffd23f"/>',
  hashmaps:
    '<rect x="2" y="4" width="9" height="7" rx="2" fill="#ff8a3d"/><path d="M13 7.5h4" stroke="#a9b2b5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="4" width="11" height="7" rx="2" fill="#4fc3c0"/><rect x="2" y="13" width="9" height="7" rx="2" fill="#ff8a3d"/><path d="M13 16.5h4" stroke="#a9b2b5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="13" width="7" height="7" rx="2" fill="#4fc3c0"/><rect x="2" y="22" width="9" height="7" rx="2" fill="#ff8a3d"/><path d="M13 25.5h4" stroke="#a9b2b5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="22" width="9" height="7" rx="2" fill="#4fc3c0"/>',
  stacks:
    '<rect x="4" y="23" width="24" height="6" rx="2" fill="#c9453d"/><rect x="4" y="15.5" width="24" height="6" rx="2" fill="#f2736b"/><rect x="4" y="8" width="24" height="6" rx="2" fill="#ffa59e"/><path d="M16 5V1.500M13.500 3.500 16 1l2.500 2.500" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  sorting:
    '<rect x="3" y="22" width="5.5" height="7" rx="1.5" fill="#4b8fe0"/><rect x="10" y="17" width="5.5" height="12" rx="1.5" fill="#4fc3c0"/><rect x="17" y="11" width="5.5" height="18" rx="1.5" fill="#77c24c"/><rect x="24" y="4" width="5.5" height="25" rx="1.5" fill="#ffd23f"/>',
  strategies:
    '<path d="M5 27V20q0-5 5-5h6" stroke="#a9b2b5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 15V7M16 15q8 0 8 8v3" stroke="#a9b2b5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="27" r="3.5" fill="#77c24c"/><circle cx="16" cy="5.5" r="4" fill="#ffd23f"/><circle cx="24" cy="26" r="3.5" fill="#f2736b"/><circle cx="16" cy="15" r="3.5" fill="#4b8fe0"/>',
  dynamic:
    '<rect x="3" y="3" width="8" height="8" rx="2" fill="#6a4bb8"/><rect x="12" y="3" width="8" height="8" rx="2" fill="#9266ea"/><rect x="21" y="3" width="8" height="8" rx="2" fill="#b99bf5"/><rect x="3" y="12" width="8" height="8" rx="2" fill="#9266ea"/><rect x="12" y="12" width="8" height="8" rx="2" fill="#b99bf5"/><rect x="21" y="12" width="8" height="8" rx="2" fill="#ffd23f"/><rect x="3" y="21" width="8" height="8" rx="2" fill="#b99bf5"/><rect x="12" y="21" width="8" height="8" rx="2" fill="#ffd23f"/><rect x="21" y="21" width="8" height="8" rx="2" fill="#ffd23f"/>',
  learning:
    '<path d="M4 3v25h25" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 24 27 7" stroke="#ff8a3d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="17" r="2.3" fill="#4fc3c0"/><circle cx="13" cy="23" r="2.3" fill="#4fc3c0"/><circle cx="18" cy="11" r="2.3" fill="#4fc3c0"/><circle cx="21" cy="17" r="2.3" fill="#4fc3c0"/><circle cx="26" cy="12" r="2.3" fill="#4fc3c0"/>',
  memory:
    '<path d="M2 9.5h28" stroke="#ffd23f" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 15.5h28" stroke="#ffd23f" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 21.5h28" stroke="#ffd23f" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="4" width="20" height="24" rx="3" fill="#3f7fd0"/><rect x="10" y="8" width="12" height="16" rx="2" fill="#79b4f2"/>',
  threads:
    '<path d="M3 7q6.500-6 13 0t13 0" stroke="#4fc3c0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 16q6.500-6 13 0t13 0" stroke="#ffd23f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 25q6.500-6 13 0t13 0" stroke="#f2736b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  network:
    '<rect x="3" y="3" width="26" height="8" rx="2" fill="#79b4f2"/><circle cx="8" cy="7" r="1.7" fill="#77c24c"/><path d="M16 11v6M6 23v-6h20v6" stroke="#a9b2b5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="2" y="22" width="9" height="7" rx="2" fill="#ff8a3d"/><rect x="21" y="22" width="9" height="7" rx="2" fill="#ff8a3d"/>',
  vectors:
    '<path d="M5 3v24h24" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 26 24 17M19 15.500l5.500 1.300-2.700 5" stroke="#4fc3c0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 26 14 6M9 8.500 14.300 5.500 16.500 11" stroke="#ff8a3d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  matrices:
    '<path d="M7 3H3v26h4M25 3h4v26h-4" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="7.500" y="7" width="7.500" height="8" rx="2" fill="#ff8a3d"/><rect x="17" y="7" width="7.500" height="8" rx="2" fill="#4fc3c0"/><rect x="7.500" y="17" width="7.500" height="8" rx="2" fill="#4b8fe0"/><rect x="17" y="17" width="7.500" height="8" rx="2" fill="#ffd23f"/>',
  lines:
    '<path d="M4 3v25h25" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 8 28 22" stroke="#f2736b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 24 28 6" stroke="#4b8fe0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="15" r="3.600" fill="#ffd23f"/>',
  spread:
    '<path d="M2 26c7 0 7-20 14-20s7 20 14 20z" fill="#4b8fe0"/><path d="M11.500 26V13.500Q13.500 6 16 6t4.500 7.500V26z" fill="#79b4f2"/><path d="M16 3v23" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 28h28" stroke="#a9b2b5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  distance:
    '<path d="M6 26h20V7" stroke="#a9b2b5" stroke-width="2.4" stroke-dasharray="3 4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 26 26 6" stroke="#4fc3c0" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="26" r="4" fill="#ff8a3d"/><circle cx="26" cy="6" r="4" fill="#ffd23f"/>',
  gradient:
    '<path d="M2.500 4q4 24 13.500 24T29.500 4" stroke="#9266ea" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.500" cy="8" r="4.200" fill="#ffd23f"/><circle cx="12" cy="16" r="2.600" fill="#ffd23f"/><circle cx="16" cy="22" r="2.200" fill="#ff8a3d"/>',
  machine:
    '<path d="M2 16h8M22 16h7" stroke="#a9b2b5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="m25.500 12 4 4-4 4" stroke="#a9b2b5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="7" y="6" width="17" height="20" rx="4" fill="#3a9d73"/><rect x="7" y="6" width="17" height="6" rx="3" fill="#6fcfa4"/><circle cx="15.500" cy="18.500" r="4" fill="#ffd23f"/>',
  shapes:
    '<path fill="#ffd23f" d="M16 2.500 23.500 15h-15z"/><rect x="3" y="17" width="12" height="12" rx="2.500" fill="#4b8fe0"/><circle cx="23.500" cy="23" r="6.200" fill="#f2736b"/>',
  funnel:
    '<circle cx="8" cy="4.500" r="2.700" fill="#ff8a3d"/><circle cx="16" cy="4" r="2.700" fill="#4b8fe0"/><circle cx="24" cy="4.500" r="2.700" fill="#ff8a3d"/><path fill="#4fc3c0" d="M3 9h26L19 19.500V25l-6 2v-7.500z"/><path fill="#8be3dd" d="M3 9h26l-3 3.200H6z"/><circle cx="16" cy="29" r="2.500" fill="#ff8a3d"/>',
  lambda:
    '<circle cx="16" cy="16" r="13.500" fill="#7957c9"/><path d="M11 8.500h2.200q1.800 0 2.500 2L21.500 24M16 13.500 10.500 24" stroke="#fff" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  interpreter:
    '<rect x="2" y="4" width="28" height="24" rx="4" fill="#3f7fd0"/><path fill="#79b4f2" d="M2 10V8a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v2z"/><path d="m7 15 4 4-4 4" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path fill="#ffd23f" d="M16.500 13.500v11L26 19z"/>',
  accumulator:
    '<rect x="8" y="2.500" width="16" height="5" rx="2" fill="#a0734f"/><path fill="#b9d9ea" d="M9 7.500h14q4 3 4 7V25a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V14.500q0-4 4-7z"/><circle cx="10.500" cy="24" r="3.300" fill="#ff8a3d"/><circle cx="17.500" cy="24.500" r="3.300" fill="#4b8fe0"/><circle cx="23" cy="20.500" r="3" fill="#77c24c"/><circle cx="14" cy="18" r="3.300" fill="#f2736b"/><circle cx="20" cy="14.500" r="2.800" fill="#d2931a"/>',
  specification:
    '<rect x="3" y="4" width="20" height="25" rx="3" fill="#f3dcc0"/><rect x="8" y="2" width="10" height="5" rx="2" fill="#a0734f"/><path d="m7 13 2 2 3.500-4M7 21l2 2 3.500-4" stroke="#4f9a2c" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="m25 24 4 4.500" stroke="#3f7fd0" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="19" r="6" fill="#d5ebfb" stroke="#3f7fd0" stroke-width="2.600"/>',
  modules:
    '<path fill="#ffaaa4" d="m16 2 6.500 3.300L16 8.600 9.500 5.300z"/><path fill="#f2736b" d="M9 6.500 15.500 9.800v6L9 12.500z"/><path fill="#c9453d" d="M23 6.500 16.500 9.800v6l6.500-3.300z"/><path fill="#8be3dd" d="m8.500 15 6.500 3.300-6.500 3.300L2 18.300z"/><path fill="#4fc3c0" d="M1.500 19.500 8 22.800v6l-6.500-3.300z"/><path fill="#34a19a" d="M15.500 19.500 9 22.800v6l6.500-3.300z"/><path fill="#ffe79a" d="m23.500 15 6.500 3.300-6.500 3.300-6.500-3.300z"/><path fill="#ffd23f" d="M16.500 19.500 23 22.800v6l-6.500-3.300z"/><path fill="#d2931a" d="M30.500 19.500 24 22.800v6l6.500-3.300z"/>',
  chain:
    '<g fill="none" stroke-width="4"><rect x="1.500" y="5" width="15" height="10" rx="5" stroke="#9266ea" transform="rotate(45 9 10)"/><rect x="15.500" y="17" width="15" height="10" rx="5" stroke="#4fc3c0" transform="rotate(45 23 22)"/><path d="m11.500 11.500 9 9" stroke="#ffd23f" stroke-linecap="round"/></g>',
  layers:
    '<path fill="#4b8fe0" d="m16 15.500 14 6.800-14 6.800-14-6.800z"/><path fill="#4fc3c0" d="m16 9.200 14 6.800-14 6.800L2 16z"/><path fill="#ffd23f" d="M16 3l14 6.800-14 6.800L2 9.800z"/>',
  classify:
    '<path d="M5 28 27 4" stroke="#a9b2b5" stroke-width="2.6" fill="none" stroke-dasharray="4 4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="7" r="3.2" fill="#4fc3c0"/><circle cx="14" cy="5.5" r="3.2" fill="#4fc3c0"/><circle cx="7" cy="16" r="3.2" fill="#4fc3c0"/><path fill="#ff8a3d" d="m26 11 4 7h-8z"/><path fill="#ff8a3d" d="m18 21 4 7h-8z"/><path fill="#ff8a3d" d="m27 21 4 7h-8z"/>',
  overfit:
    '<path d="M4 3v25h25" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 22C9 4 13 6 15 14s5 9 7 2 3-8 6-9" stroke="#f2736b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="22" r="2.6" fill="#ffd23f"/><circle cx="12" cy="7.5" r="2.6" fill="#ffd23f"/><circle cx="18.5" cy="19.5" r="2.6" fill="#ffd23f"/><circle cx="27.5" cy="7" r="2.6" fill="#ffd23f"/>',
  prepare:
    '<path d="M7 4v24M16 4v24M25 4v24" stroke="#a9b2b5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="2.5" y="17" width="9" height="6.5" rx="2.5" fill="#ff8a3d"/><rect x="11.5" y="6" width="9" height="6.5" rx="2.5" fill="#4fc3c0"/><rect x="20.5" y="14" width="9" height="6.5" rx="2.5" fill="#ffd23f"/>',
  sets:
    '<circle cx="11.5" cy="16" r="9.5" fill="#4b8fe0"/><circle cx="20.5" cy="16" r="9.5" fill="#f2736b"/><path fill="#ffd23f" d="M16 7.630a9.500 9.500 0 0 1 0 16.740a9.500 9.500 0 0 1 0-16.740z"/>',
  record:
    '<rect x="3" y="5" width="26" height="22" rx="4" fill="#3f7fd0"/><rect x="6.5" y="9" width="8" height="9" rx="2" fill="#ffd23f"/><path d="M18.500 11h6.500M18.500 16h4.500M7.500 22h17.500" stroke="#b9d8f8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  calendar:
    '<rect x="3" y="5" width="26" height="24" rx="4" fill="#f3dcc0"/><path fill="#e5574f" d="M3 13V9q0-4 4-4h18q4 0 4 4v4z"/><path d="M10 3v5M22 3v5" stroke="#a9b2b5" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="21" r="5.8" fill="#4b8fe0"/><path d="M16 18v3.200l2.200 1.300" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  generator:
    '<path fill="#3f7fd0" d="M3 5q0-2 2-2h22q2 0 2 2v7q0 2-2 2h-6l-2 4h-6l-2-4H5q-2 0-2-2z"/><circle cx="9" cy="8.5" r="2.5" fill="#79b4f2"/><circle cx="16" cy="8.5" r="2.5" fill="#ffd23f"/><circle cx="23" cy="8.5" r="2.5" fill="#79b4f2"/><circle cx="16" cy="22" r="2.8" fill="#ffd23f"/><path d="M10 29h12" stroke="#a9b2b5" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  charts:
    '<path d="M4 3v25h25" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="17" width="5" height="9" rx="1.5" fill="#4fc3c0"/><rect x="15.5" y="12" width="5" height="14" rx="1.5" fill="#4b8fe0"/><rect x="23" y="15" width="5" height="11" rx="1.5" fill="#4fc3c0"/><path d="M9 11 17 5.500l8 3.500" stroke="#ff8a3d" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  numpy:
    '<path fill="#79b4f2" d="m16 2 12.500 7L16 16 3.500 9z"/><path fill="#3f7fd0" d="M3.500 9 16 16v14L3.500 23z"/><path fill="#ffd23f" d="M28.500 9 16 16v14l12.500-7z"/><path d="M9.750 5.500 22.250 12.500v14M22.250 5.500 9.750 12.500v14M3.500 16 16 23l12.500-7" stroke="#1d3a5c" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  table:
    '<rect x="3" y="4" width="26" height="24" rx="3" fill="#4b8fe0"/><rect x="5" y="11.5" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/><rect x="12.8" y="11.5" width="6.4" height="4.4" rx="1.2" fill="#ffd23f"/><rect x="20.6" y="11.5" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/><rect x="5" y="17" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/><rect x="12.8" y="17" width="6.4" height="4.4" rx="1.2" fill="#ffd23f"/><rect x="20.6" y="17" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/><rect x="5" y="22.5" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/><rect x="12.8" y="22.5" width="6.4" height="4.4" rx="1.2" fill="#ffd23f"/><rect x="20.6" y="22.5" width="6.4" height="4.4" rx="1.2" fill="#b9d8f8"/>',
  shield:
    '<path fill="#5ba636" d="m16 2 12 4v9q0 10-12 15z"/><path fill="#86cf5b" d="M16 2 4 6v9q0 10 12 15z"/><path d="m10.500 15.500 4 4 7.500-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  testing:
    '<g transform="rotate(28 16 16)"><path fill="#cfe6ee" d="M10.500 4h11v20a5.500 5.500 0 0 1-11 0z"/><path fill="#77c24c" d="M10.500 14h11v10a5.500 5.500 0 0 1-11 0z"/><rect x="8.5" y="2" width="15" height="4" rx="2" fill="#a9b2b5"/><circle cx="14.5" cy="22" r="1.6" fill="#d4f2bf"/><circle cx="18" cy="18" r="1.3" fill="#d4f2bf"/></g>',
  json:
    '<path fill="#f3dcc0" d="M5 5q0-3 3-3h11l8 8v17q0 3-3 3H8q-3 0-3-3z"/><path fill="#ffa95c" d="M19 2l8 8h-5q-3 0-3-3z"/><path d="M13.500 14q-2.500 0-2.500 2.200T9 19.500q2 .8 2 3.200t2.500 2.300M18.500 14q2.500 0 2.500 2.200t2 3.300q-2 .8-2 3.200t-2.500 2.300" stroke="#b4561a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  pipeline:
    '<rect x="2" y="3" width="7" height="7" rx="2" fill="#ff8a3d"/><rect x="2" y="12.5" width="7" height="7" rx="2" fill="#4fc3c0"/><rect x="2" y="22" width="7" height="7" rx="2" fill="#ff8a3d"/><path d="M12 6.500l6 6M12 25.500l6-6M12 16h6" stroke="#a9b2b5" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="11" width="10" height="10" rx="3" fill="#ffd23f"/>',
  errors:
    '<path fill="#ffd23f" stroke="#ffd23f" stroke-width="4" stroke-linejoin="round" d="M16 5 28 26H4z"/><path d="M16 11.500v7" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="23.6" r="1.8" fill="#14191c"/>',
  easy:
    '<rect x="1.500" y="3" width="29" height="26" rx="4" fill="#5ba636"/><path d="M1.500 9V7q0-4 4-4h21q4 0 4 4v2z" fill="#86cf5b"/><circle cx="5.500" cy="6" r="1.100" fill="#fff"/><circle cx="9" cy="6" r="1.100" fill="#fff"/><rect x="3.500" y="9" width="25" height="18" rx="2" fill="#2f3a40"/><rect x="7" y="16.5" width="7" height="3" rx="1.5" fill="#86cf5b"/><rect x="15.5" y="16.5" width="9" height="3" rx="1.5" fill="#cfd8dc"/>',
  medium:
    '<rect x="1.500" y="3" width="29" height="26" rx="4" fill="#d99a12"/><path d="M1.500 9V7q0-4 4-4h21q4 0 4 4v2z" fill="#ffc83d"/><circle cx="5.500" cy="6" r="1.100" fill="#fff"/><circle cx="9" cy="6" r="1.100" fill="#fff"/><rect x="3.500" y="9" width="25" height="18" rx="2" fill="#2f3a40"/><rect x="6" y="12" width="12" height="2.2" rx="1.1" fill="#ffc83d"/><rect x="10" y="16.8" width="13" height="2.2" rx="1.1" fill="#cfd8dc"/><rect x="6" y="21.6" width="9" height="2.2" rx="1.1" fill="#ffc83d"/>',
  hard:
    '<rect x="1.500" y="3" width="29" height="26" rx="4" fill="#c43f38"/><path d="M1.500 9V7q0-4 4-4h21q4 0 4 4v2z" fill="#f2685f"/><circle cx="5.500" cy="6" r="1.100" fill="#fff"/><circle cx="9" cy="6" r="1.100" fill="#fff"/><rect x="3.500" y="9" width="25" height="18" rx="2" fill="#2f3a40"/><rect x="5.5" y="10.6" width="10" height="1.8" rx="0.9" fill="#f2685f"/><rect x="8.5" y="13.7" width="13" height="1.8" rx="0.9" fill="#cfd8dc"/><rect x="11.5" y="16.8" width="14" height="1.8" rx="0.9" fill="#ffc83d"/><rect x="14.5" y="19.9" width="11" height="1.8" rx="0.9" fill="#7cc4f2"/><rect x="8.5" y="23" width="9" height="1.8" rx="0.9" fill="#f2685f"/>'
}

export type IconName = keyof typeof ICONS

const LOGO =
  '<path d="M7 17L21 30L7 43" stroke="#ffd23f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 54H44" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><g transform="translate(44 54) rotate(24)"><path fill="#fff" d="M-5.500-14V-33.500a5.500 5.500 0 0 1 11 0V-14z"/><path fill="#ff8a3d" d="M0 0-5.500-12H5.500z"/></g>'

/** Profile pictures to choose from, on a 100 grid. The color behind them belongs to the learner. */
const AVATARS = {
  editor:
    '<rect x="16" y="24" width="68" height="54" rx="9" fill="#f4f4f1"/><path fill="#ffd23f" d="M16 38v-5a9 9 0 0 1 9-9h50a9 9 0 0 1 9 9v5z"/><circle cx="25" cy="31" r="2.500" fill="#14191c"/><circle cx="33" cy="31" r="2.500" fill="#14191c"/><path d="m31 48 7 6-7 6M61 60h11M43 67q7 5 14 0" stroke="#14191c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  cat:
    '<path fill="#ff9d4d" d="M20 56 23 19 45 34h10l22-15 3 37z"/><ellipse cx="50" cy="58" rx="31" ry="25" fill="#ff9d4d"/><path fill="#ffd3ac" d="m28 28 10 8-10 9zM72 28l-10 8 10 9z"/><path d="M50 35v9M41 37v6M59 37v6" stroke="#d9701f" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="69" rx="14" ry="9.500" fill="#fff1e0"/><circle cx="36" cy="56" r="4" fill="#14191c"/><circle cx="64" cy="56" r="4" fill="#14191c"/><path fill="#e5574f" d="M45.500 62h9L50 67z"/><path d="M50 67q-1 6-7 4.500M50 67q1 6 7 4.500" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="m14 60 11 2M14 69l11-2M86 60l-11 2M86 69l-11-2" stroke="#fff1e0" stroke-width="2.500" stroke-linecap="round"/>',
  fox:
    '<path fill="#f0743a" d="M18 16 44 32h12l26-16-2 36Q76 70 50 86 24 70 20 52z"/><path fill="#14191c" d="M18 16l14 8.500L19 37zM82 16l-14 8.500L81 37z"/><path fill="#fff3e6" d="M20 52q20 0 30 34Q24 70 20 52zM80 52q-20 0-30 34 26-16 30-34z"/><circle cx="37" cy="51" r="4" fill="#14191c"/><circle cx="63" cy="51" r="4" fill="#14191c"/><ellipse cx="50" cy="80" rx="6" ry="5" fill="#14191c"/>',
  panda:
    '<circle cx="26" cy="33" r="12" fill="#262c30"/><circle cx="74" cy="33" r="12" fill="#262c30"/><ellipse cx="50" cy="56" rx="33" ry="29" fill="#f8f8f5"/><ellipse cx="36" cy="54" rx="8.500" ry="10.500" fill="#262c30" transform="rotate(25 36 54)"/><ellipse cx="64" cy="54" rx="8.500" ry="10.500" fill="#262c30" transform="rotate(-25 64 54)"/><circle cx="37.500" cy="53" r="3.500" fill="#fff"/><circle cx="62.500" cy="53" r="3.500" fill="#fff"/><ellipse cx="50" cy="66" rx="5" ry="3.500" fill="#262c30"/><path d="M50 69q-1 6-7 4.500M50 69q1 6 7 4.500" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  bunny:
    '<rect x="29" y="5" width="16" height="46" rx="8" fill="#f2eeea" transform="rotate(-7 37 28)"/><rect x="55" y="5" width="16" height="46" rx="8" fill="#f2eeea" transform="rotate(7 63 28)"/><rect x="33.500" y="12" width="7" height="32" rx="3.500" fill="#ffaaa4" transform="rotate(-7 37 28)"/><rect x="59.500" y="12" width="7" height="32" rx="3.500" fill="#ffaaa4" transform="rotate(7 63 28)"/><ellipse cx="50" cy="63" rx="28" ry="24" fill="#f2eeea"/><circle cx="31" cy="70" r="5" fill="#ffc9c4"/><circle cx="69" cy="70" r="5" fill="#ffc9c4"/><circle cx="39" cy="59" r="4" fill="#14191c"/><circle cx="61" cy="59" r="4" fill="#14191c"/><path fill="#e5574f" d="M46 65h8l-4 4.500z"/><path d="M50 69.500q-1 6-6 4.500M50 69.500q1 6 6 4.500" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  owl:
    '<path fill="#8a5a3b" d="M20 18q14 8 30 8t30-8v38a30 30 0 0 1-60 0z"/><path fill="#c99a6b" d="M33 70q17 12 34 0-3 14-17 16-14-2-17-16z"/><circle cx="35" cy="48" r="15" fill="#fff"/><circle cx="65" cy="48" r="15" fill="#fff"/><circle cx="37" cy="48" r="7" fill="#14191c"/><circle cx="63" cy="48" r="7" fill="#14191c"/><circle cx="39.500" cy="45.500" r="2.300" fill="#fff"/><circle cx="65.500" cy="45.500" r="2.300" fill="#fff"/><path fill="#ffb52e" d="M44 57h12l-6 12z"/>',
  frog:
    '<circle cx="29" cy="37" r="14" fill="#68b53c"/><circle cx="71" cy="37" r="14" fill="#68b53c"/><ellipse cx="50" cy="60" rx="36" ry="25" fill="#86cf5b"/><circle cx="29" cy="36" r="9" fill="#fff"/><circle cx="71" cy="36" r="9" fill="#fff"/><circle cx="30.5" cy="37" r="5" fill="#14191c"/><circle cx="69.5" cy="37" r="5" fill="#14191c"/><path d="M30 62q20 16 40 0" stroke="#14191c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="24" cy="62" r="4.500" fill="#f58b84"/><circle cx="76" cy="62" r="4.500" fill="#f58b84"/><path d="M46 52h.1M54 52h.1" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  penguin:
    '<path fill="#2b3947" d="M18 92V50a32 32 0 0 1 64 0v42z"/><path fill="#f8f8f5" d="M50 45q8-11 18-6 10 6 6 20-4 10-2 33H28q2-23-2-33-4-14 6-20 10-5 18 6z"/><circle cx="38" cy="52" r="4" fill="#14191c"/><circle cx="62" cy="52" r="4" fill="#14191c"/><path fill="#ffa62e" d="M40 60q10-7 20 0-4 10-10 10t-10-10z"/><path d="M41 61.500h18" stroke="#d27a12" stroke-width="2.500" stroke-linecap="round"/>',
  octopus:
    '<path d="M30 62q0 16-12 16M42 64q0 20-9 22M58 64q0 20 9 22M70 62q0 16 12 16" stroke="#d9566f" stroke-width="10" fill="none" stroke-linecap="round"/><path fill="#f27a90" d="M22 48a28 28 0 0 1 56 0q0 12-6 20H28q-6-8-6-20z"/><circle cx="38" cy="29" r="4" fill="#f9a9b8"/><circle cx="48" cy="25" r="2.500" fill="#f9a9b8"/><circle cx="38" cy="49" r="8" fill="#fff"/><circle cx="62" cy="49" r="8" fill="#fff"/><circle cx="39.5" cy="50" r="4.5" fill="#14191c"/><circle cx="60.5" cy="50" r="4.5" fill="#14191c"/><path d="M45 61q5 4 10 0" stroke="#14191c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  robot:
    '<path d="M50 28V16" stroke="#8296a3" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="14" r="6" fill="#ffd23f"/><rect x="12" y="44" width="76" height="18" rx="7" fill="#8296a3"/><rect x="20" y="27" width="60" height="52" rx="13" fill="#c3d0d8"/><rect x="27" y="36" width="46" height="23" rx="9" fill="#1d2a33"/><circle cx="39" cy="47.500" r="5" fill="#52e0d6"/><circle cx="61" cy="47.500" r="5" fill="#52e0d6"/><path d="M39 69h22" stroke="#5c707d" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 7.200"/>',
  ghost:
    '<path fill="#f8f8f5" d="M22 86V48a28 28 0 0 1 56 0v38l-9.300-8-9.400 8-9.300-8-9.300 8-9.400-8z"/><ellipse cx="40" cy="48" rx="4.500" ry="6.500" fill="#14191c"/><ellipse cx="60" cy="48" rx="4.500" ry="6.500" fill="#14191c"/><ellipse cx="50" cy="62" rx="5" ry="5.500" fill="#14191c"/><circle cx="31" cy="58" r="4.500" fill="#ffc2bd"/><circle cx="69" cy="58" r="4.500" fill="#ffc2bd"/>'
}

export type AvatarName = keyof typeof AVATARS
export const AVATAR_NAMES = Object.keys(AVATARS) as AvatarName[]

/** Topics without a picture of their own show the one of their language. */
const TOPIC_ICONS: Record<string, IconName> = {
  variables: 'variables',
  conditions: 'conditions',
  loops: 'loops',
  functions: 'functions',
  lists: 'lists',
  'syntax-basics': 'variables',
  'syntax-control-flow': 'loops',
  'syntax-functions': 'functions',
  'syntax-collections': 'lists',
  'syntax-pitfalls': 'errors',
  recursion: 'recursion',
  hashmaps: 'hashmaps',
  'stacks-queues': 'stacks',
  trees: 'tree',
  'sorting-searching': 'sorting',
  graphs: 'graph',
  strategies: 'strategies',
  'dynamic-programming': 'dynamic',
  vectors: 'vectors',
  matrices: 'matrices',
  'functions-lines': 'lines',
  'mean-spread': 'spread',
  'distance-similarity': 'distance',
  'change-gradient': 'gradient',
  'fp-getting-started': 'machine',
  'fp-data': 'shapes',
  'fp-recursion': 'recursion',
  'fp-higher-order': 'funnel',
  'fp-lambda-calculus': 'lambda',
  'fp-interpreter': 'interpreter',
  'fp-accumulators': 'accumulator',
  'fp-specification': 'specification',
  'fp-modularity': 'modules',
  'fp-monads': 'chain',
  'fp-monad-transformers': 'layers',
  'fp-concurrency': 'threads',
  'kl-collections': 'sets',
  'kl-dataclasses-errors': 'record',
  'kl-datetime': 'calendar',
  'kl-generators-decorators': 'generator',
  'kl-matplotlib': 'charts',
  'kl-numpy': 'numpy',
  'kl-pandas': 'table',
  'kl-pydantic': 'shield',
  'kl-pytest': 'testing',
  'kl-text-json-paths': 'json',
  'kl-arrays-iterables': 'pipeline',
  'kl-errors-json': 'errors',
  'kl-objects-maps-sets': 'hashmaps',
  'ml-regression': 'learning',
  'ml-classification': 'classify',
  'ml-overfitting': 'overfit',
  'ml-prepare-data': 'prepare'
}

export function topicIcon(topic: { folder: string; area: string; language: string }): IconName {
  const own = TOPIC_ICONS[topic.folder.replace(/-javascript$/, '')]
  if (own) return own
  if (topic.area === 'advanced') return 'learning'
  if (topic.area === 'maths') return 'maths'
  return areaIcon(topic.language)
}

export const areaIcon = (areaId: string): IconName => (areaId in ICONS ? (areaId as IconName) : 'book')

/** Decoration: the text beside it says the same. */
export function Icon({ name, size = 32 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="art"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  )
}

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg
      className="art logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: LOGO }}
    />
  )
}

/** A name this version does not know, e.g. from a newer file, shows the first picture. */
export function Avatar({ name = 'editor' }: { name?: string }) {
  const art = AVATARS[Object.hasOwn(AVATARS, name) ? (name as AvatarName) : 'editor']
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: `<path fill="#fff" fill-opacity=".13" d="M0 70q50-26 100 0v30H0z"/>${art}` }}
    />
  )
}

// editor, frame, letter, and for SS the letter behind
const RANK_COLORS: Record<Rank, [string, string, string, string?]> = {
  SS: ['#1e1338', '#9266ea', '#cdb4ff', '#7957c9'],
  S: ['#252b30', '#b4bfc6', '#ffffff'],
  A: ['#8fdc6e', '#58ab3a', '#0f2b04'],
  B: ['#6fd6cf', '#34a19a', '#042b28'],
  C: ['#8bbdf0', '#4a86cc', '#071f3c'],
  D: ['#d8bd95', '#a3845a', '#2b1d0b'],
  F: ['#a8716d', '#7a4a47', '#2b0f0d']
}
const CODE_COLORS = ['#e5574f', '#ff8a3d', '#ffd23f', '#77c24c', '#4fc3c0', '#4b8fe0'] as const
const OUTLINE = '#1d2021'
// Each line of code: indent, then the widths of two words.
const CODE_LINES = [
  [0, 0.34, 0.2],
  [0.1, 0.2, 0.42],
  [0.1, 0.5, 0.16],
  [0.2, 0.26, 0.34],
  [0.1, 0.16, 0.3],
  [0, 0.46, 0.24]
] as const

const mix = (a: string, b: string, share: number) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - share) + parseInt(b.slice(i, i + 2), 16) * share))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')

function BigS({ x, y, scale, fill, edge }: { x: number; y: number; scale: number; fill: string; edge: string }) {
  const path = (end: number) => `M${18 + end}-24H-4Q-16-24-16-12T-4 0H4Q16 0 16 12T4 24H${-18 - end}`
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) skewX(-8)`} fill="none">
      <path d={path(4)} stroke={edge} strokeWidth="22" />
      <path d={path(0)} stroke={fill} strokeWidth="14" />
    </g>
  )
}

const Star = ({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) => (
  <path
    className="rank-star"
    fill={fill}
    d={`M${x} ${y - s}q${s * 0.15} ${s * 0.85} ${s} ${s}q${-s * 0.85} ${s * 0.15} ${-s} ${s}q${-s * 0.15} ${-s * 0.85} ${-s} ${-s}q${s * 0.85} ${-s * 0.15} ${s} ${-s}z`}
  />
)

/** A rank is an editor that fills with code: one more line per rank. */
export function RankBadge({
  rank,
  size = 32,
  label,
  buildStamp
}: {
  rank: Rank
  size?: number
  label: string
  /** Builds the badge up (code lines, then each part at this time in ms) instead of showing it at once. */
  buildStamp?: number
}) {
  const building = buildStamp !== undefined
  let parts = 0
  // Each part pops inside its own plain group: scaling the part itself would drop its translate/skew and move the S.
  const part = (node: ReactNode) =>
    building ? (
      <g
        className="rank-part"
        style={{ '--at': `${buildStamp + parts++ * 48}ms`, '--peak': 1.05 + RANKS.indexOf(rank) * 0.018 } as CSSProperties}
      >
        {node}
      </g>
    ) : (
      node
    )
  const lines = 'FDCBAS'.indexOf(rank[0]!) + 1
  const isTop = rank === 'S' || rank === 'SS'
  const [pane, frame, ink, back] = RANK_COLORS[rank]
  const [x, y, w, h] = rank === 'SS' ? [-3, 7, 106, 75] : [11, 12, 78, 66]
  const lineHeight = (h - 16) / 6
  const centerY = y + 11 + (h - 14) / 2
  const scale = ((h - 17) / 66) * 0.97
  return (
    <svg className={building ? 'rank is-building' : 'rank'} width={size} height={size * 0.84} viewBox="0 0 100 84" role="img" aria-label={label}>
      <g transform={rank === 'F' ? 'rotate(-7 50 46)' : undefined}>
        <rect x={x} y={y} width={w} height={h} rx="7" fill={frame} stroke={OUTLINE} strokeWidth="1.5" />
        {([0, 2, 3] as const).map((color, i) => (
          <circle key={color} cx={x + 7 + i * 5.5} cy={y + 5.8} r="1.9" fill={isTop ? CODE_COLORS[color] : pane} />
        ))}
        <rect x={x + 3} y={y + 11} width={w - 6} height={h - 14} rx="4" fill={pane} />
        {CODE_LINES.slice(0, lines).map(([indent, first, second], i) => {
          const start = x + 6 + indent * (w - 6)
          const top = y + 12 + lineHeight * (i + 0.24)
          return [first, second].map((width, j) => (
            <rect
              key={`${i}-${j}`}
              className={building ? 'rank-line' : undefined}
              style={building ? ({ '--at': `${CODE_START_MS + (i * 2 + j) * SEGMENT_MS}ms` } as CSSProperties) : undefined}
              x={j === 0 ? start : start + first * (w - 12) + 3}
              y={top}
              width={width * (w - 12)}
              height={lineHeight * 0.52}
              rx={lineHeight * 0.26}
              fill={
                isTop
                  ? mix(pane, CODE_COLORS[(i * 2 + j) % 6]!, rank === 'SS' ? 0.62 : 0.75)
                  : mix(pane, ink, j === 0 ? 0.36 : 0.22)
              }
            />
          ))
        })}
        {rank === 'SS' && (
          <>
            {part(<BigS x={50 - 5.5 * scale} y={centerY - 0.9 * scale} scale={scale} fill={back!} edge={pane} />)}
            {part(<BigS x={50 + 5.5 * scale} y={centerY + 0.9 * scale} scale={scale} fill={ink} edge={pane} />)}
          </>
        )}
        {rank === 'S' && part(<BigS x={50} y={centerY} scale={scale} fill={ink} edge={pane} />)}
        {!isTop &&
          part(
          <text
            x="50"
            y={centerY + (h - 17) * 0.335}
            textAnchor="middle"
            fontFamily="var(--font-ui)"
            fontWeight="900"
            fontSize={(h - 17) * 0.94}
            fill={ink}
            stroke={pane}
            strokeWidth="7"
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            {rank}
          </text>
          )}
        {rank === 'F' &&
          part(
          <path
            d="M69 12 61 27 71 39 60 54 68 78"
            stroke={OUTLINE}
            strokeWidth="3.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          )}
      </g>
      {/* Stars only where the rank is the point of the screen, never in lists (boxes.css hides them there). */}
      {size >= 60 && rank === 'SS' && (
        <>
          {part(<Star x={-9} y={10} s={6} fill="#ffffff" />)}
          {part(<Star x={109} y={8} s={6} fill="#ffffff" />)}
        </>
      )}
      {size >= 60 && rank === 'S' && (
        <>
          {part(<Star x={97} y={14} s={6} fill="#fff3c4" />)}
          {part(<Star x={3} y={79} s={5} fill="#fff3c4" />)}
        </>
      )}
    </svg>
  )
}
