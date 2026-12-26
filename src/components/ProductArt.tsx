import type { ReactElement } from 'react';

/*
 * Product pictures, drawn as SVG so the project needs no image files and every
 * colour option can be previewed. Each drawing stands on y=200, the bottom of
 * its 200x200 box, so products line up on the shelf.
 *
 * To use photos instead, add an `image` field to Product and render an <img>
 * where <ProductArt> is used.
 */
const WOOD = '#c98f55';
const WOOD_DARK = '#a56f3b';
const BRASS = '#d9a531';
const STEEL = '#b4c2c1';
const STEEL_DARK = '#8b9d9b';
const INK = '#12241f';
const CREAM = '#fff6e3';
const LEAF = '#2f7d5b';
const SHADE = 'rgba(0,0,0,0.16)';
const SHINE = 'rgba(255,255,255,0.35)';

const drawings = {
  tableLamp: (c: string) => (
    <>
      <rect x="95" y="100" width="10" height="84" fill={BRASS} />
      <path d="M60 200a40 24 0 0 1 80 0z" fill={BRASS} />
      <path d="M66 34h68l28 74H38z" fill={c} />
      <path d="M112 34h22l28 74h-36z" fill={SHADE} />
    </>
  ),
  globeLamp: (c: string) => (
    <>
      <circle cx="100" cy="98" r="58" fill={CREAM} />
      <path d="M100 40a58 58 0 0 1 0 116c26-16 38-36 38-58s-12-42-38-58z" fill="#f3e2b8" />
      <path d="M58 148h84l12 52H46z" fill={c} />
      <path d="M118 148h24l12 52h-28z" fill={SHADE} />
    </>
  ),
  lantern: (c: string) => (
    <>
      <path d="M58 86V62a42 42 0 0 1 84 0v24" fill="none" stroke={INK} strokeWidth="5" />
      <path d="M84 44h32v14H84z" fill={c} />
      <path d="M66 58h68l10 22H56z" fill={c} />
      <rect x="64" y="80" width="72" height="84" fill="#fbe7a8" />
      <path d="M100 98c14 18 18 28 18 38a18 18 0 0 1-36 0c0-10 4-20 18-38z" fill="#f2a81e" />
      <path d="M64 80h6v84h-6zM130 80h6v84h-6zM97 80h6v18h-6z" fill={c} />
      <path d="M50 164h100v36H50z" fill={c} />
      <path d="M118 164h32v36h-32zM118 58h16l10 22h-22z" fill={SHADE} />
    </>
  ),
  deskLamp: (c: string) => (
    <>
      <path d="M78 190 58 104l68-52" fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
      <circle cx="58" cy="104" r="9" fill={BRASS} />
      <path d="M36 200a42 18 0 0 1 84 0z" fill={c} />
      <path d="m112 40 26-20 44 48-62 38z" fill={c} />
      <path d="m138 20 44 48-24 15-32-53z" fill={SHADE} />
      <path d="m120 106 62-38a36 36 0 0 1-62 38z" fill="#fbe7a8" />
    </>
  ),
  kettle: (c: string) => (
    <>
      <path d="M56 104C52 44 148 44 144 104" fill="none" stroke={INK} strokeWidth="9" />
      <path d="M146 130c22-4 22-32 42-38l6 12c-14 8-18 48-46 60z" fill={c} />
      <path d="M44 200c-18-30-12-92 56-92s74 62 56 92z" fill={c} />
      <path d="M122 111c42 10 48 60 34 89h-28c14-30 14-66-6-89z" fill={SHADE} />
      <path d="M66 112a34 14 0 0 1 68 0z" fill={INK} />
      <circle cx="100" cy="94" r="8" fill={BRASS} />
      <path d="M58 150c2-12 8-20 16-24" fill="none" stroke={SHINE} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  kadhai: (c: string) => (
    <>
      <path d="M28 128c-26-4-26-30 4-28M172 128c26-4 26-30-4-28" fill="none" stroke={BRASS} strokeWidth="8" />
      <path d="M18 112h164c0 54-34 88-82 88s-82-34-82-88z" fill={c} />
      <path d="M140 112h42c0 50-28 82-70 87 20-18 28-50 28-87z" fill={SHADE} />
      <rect x="14" y="104" width="172" height="11" rx="5" fill={INK} />
      <path d="M40 136c4 16 12 28 24 36" fill="none" stroke={SHINE} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  tiffin: (c: string) => (
    <>
      <path d="M46 196V54a54 34 0 0 1 108 0v142" fill="none" stroke={STEEL_DARK} strokeWidth="7" />
      <rect x="80" y="14" width="40" height="13" rx="6" fill={INK} />
      <path d="M58 72a42 18 0 0 1 84 0z" fill={STEEL} />
      <rect x="54" y="72" width="92" height="42" rx="5" fill={c} />
      <rect x="54" y="116" width="92" height="42" rx="5" fill={c} />
      <rect x="54" y="160" width="92" height="40" rx="5" fill={c} />
      <path d="M122 72h19a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5h-19zM122 116h19a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5h-19zM122 160h19a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5h-19z" fill={SHADE} />
      <path d="M54 72h92v7H54zM54 116h92v7H54zM54 160h92v7H54z" fill={STEEL} />
    </>
  ),
  masalaDabba: (c: string) => (
    <>
      <circle cx="100" cy="118" r="82" fill={c} />
      <circle cx="100" cy="118" r="70" fill={STEEL} />
      <circle cx="100" cy="118" r="70" fill="none" stroke={STEEL_DARK} strokeWidth="3" />
      {[
        [100, 118, '#e3a21a'],
        [100, 74, '#b8321f'],
        [138, 96, '#5b3a22'],
        [138, 140, '#8a9a3c'],
        [100, 162, '#2b2320'],
        [62, 140, '#d9793a'],
        [62, 96, '#f0dfb4'],
      ].map(([x, y, fill]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="20" fill="#dfe7e6" />
          <circle cx={x} cy={y} r="15" fill={fill as string} />
        </g>
      ))}
    </>
  ),
  mugs: (c: string) => (
    <>
      <path d="M126 58h16a20 20 0 0 1 0 40h-16M136 146h18a20 20 0 0 1 0 38h-18" fill="none" stroke={c} strokeWidth="9" />
      <path d="M58 44h74l-4 70H62z" fill={c} />
      <path d="M50 122h90l-5 78H55z" fill={c} />
      <path d="M112 44h20l-4 70h-18zM116 122h24l-5 78h-22z" fill={SHADE} />
      <rect x="54" y="40" width="82" height="8" rx="4" fill={INK} />
      <rect x="46" y="116" width="98" height="8" rx="4" fill={INK} />
    </>
  ),
  bowls: (c: string) => (
    <>
      <path d="M44 74h112c0 26-18 42-40 42H84c-22 0-40-16-40-42z" fill={CREAM} />
      <path d="M36 108h128c0 28-20 46-46 46H82c-26 0-46-18-46-46z" fill={BRASS} />
      <path d="M26 146h148c0 30-22 48-50 48v6H76v-6c-28 0-50-18-50-48z" fill={c} />
      <path d="M126 74h30c0 26-18 42-40 42 8-10 10-26 10-42zM132 108h32c0 28-20 46-46 46 10-12 14-28 14-46zM140 146h34c0 30-22 48-50 48 12-12 16-30 16-48z" fill={SHADE} />
    </>
  ),
  plates: (c: string) => (
    <>
      <circle cx="120" cy="124" r="76" fill={CREAM} />
      <circle cx="120" cy="124" r="76" fill={SHADE} />
      <circle cx="88" cy="116" r="84" fill={c} />
      <circle cx="88" cy="116" r="74" fill={CREAM} />
      <circle cx="88" cy="116" r="50" fill="none" stroke={c} strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <circle key={i} cx={88 + 62 * Math.cos(a)} cy={116 + 62 * Math.sin(a)} r="4.5" fill={c} />;
      })}
    </>
  ),
  jug: (c: string) => (
    <>
      <path d="M132 76c44-10 48 72 2 84" fill="none" stroke={c} strokeWidth="13" />
      <path d="M50 40l18 6h64l4 14c-6 30 18 48 18 88 0 26-10 44-22 52H70c-14-8-24-26-24-52 0-40 24-60 18-88z" fill={c} />
      <path d="M112 46h20l4 14c-6 30 18 48 18 88 0 26-10 44-22 52h-26c14-10 24-28 24-52 0-40-24-58-18-102z" fill={SHADE} />
      <path d="M47 136h106v14H47z" fill={CREAM} />
    </>
  ),
  stool: (c: string) => (
    <>
      <path d="M52 76h15L52 200H38zM133 76h15l14 124h-14zM93 80h14v112H93z" fill={WOOD} />
      <path d="M48 142h104v9H48z" fill={WOOD_DARK} />
      <rect x="30" y="52" width="140" height="28" rx="14" fill={c} />
      <path d="M130 52h26a14 14 0 0 1 0 28h-26z" fill={SHADE} />
    </>
  ),
  chair: (c: string) => (
    <>
      <path d="M48 10h11v190H48zM141 10h11v190h-11z" fill={WOOD} />
      <path d="M59 116h12v84H59zM129 116h12v84h-12z" fill={WOOD_DARK} />
      <path d="M44 18h112v34H44zM52 64h96v12H52z" fill={c} />
      <path d="M40 106h120l6 20H34z" fill={c} />
      <path d="M126 18h30v34h-30zM128 106h32l6 20h-32z" fill={SHADE} />
      <path d="M52 160h96v8H52z" fill={WOOD} />
    </>
  ),
  sideTable: (c: string) => (
    <>
      <path d="M94 72h12v112H94z" fill={INK} />
      <path d="M50 200c6-20 24-28 50-28s44 8 50 28z" fill={INK} />
      <rect x="22" y="58" width="156" height="17" rx="8" fill={c} />
      <path d="M130 58h40a8 8 0 0 1 0 17h-40z" fill={SHADE} />
      <rect x="66" y="42" width="60" height="8" fill="#d6246e" />
      <rect x="60" y="50" width="70" height="8" fill={CREAM} />
    </>
  ),
  stepStool: (c: string) => (
    <>
      <path d="M76 70h16L78 200H60zM146 70h16l12 130h-17z" fill={WOOD} />
      <path d="M24 138h15v62H24z" fill={WOOD_DARK} />
      <path d="M66 164h100v9H66z" fill={WOOD_DARK} />
      <rect x="64" y="56" width="110" height="18" rx="4" fill={c} />
      <rect x="14" y="124" width="100" height="18" rx="4" fill={c} />
      <path d="M144 56h26a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-26zM88 124h22a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H88z" fill={SHADE} />
    </>
  ),
  basket: (c: string) => (
    <>
      <path d="M60 86c0-50 80-50 80 0" fill="none" stroke={WOOD_DARK} strokeWidth="9" />
      <path d="M28 84h144l-18 116H46z" fill={WOOD} />
      <path d="M33 114h134l-4 26H37zM41 166h118l-4 22H45z" fill={c} />
      <path d="M60 84l8 116M88 84l3 116M112 84l-3 116M140 84l-8 116" stroke={SHADE} strokeWidth="5" />
      <rect x="22" y="78" width="156" height="13" rx="6" fill={WOOD_DARK} />
    </>
  ),
  jars: (c: string) => (
    <>
      <rect x="24" y="60" width="80" height="140" rx="12" fill="#d3e4e6" />
      <path d="M24 122h80v66a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12z" fill="#e0a43a" />
      <rect x="28" y="42" width="72" height="22" rx="5" fill={c} />
      <rect x="112" y="112" width="66" height="88" rx="11" fill="#d3e4e6" />
      <path d="M112 146h66v43a11 11 0 0 1-11 11h-44a11 11 0 0 1-11-11z" fill="#8c4a2b" />
      <rect x="116" y="95" width="58" height="20" rx="5" fill={c} />
      <path d="M36 76v104M123 126v60" stroke="rgba(255,255,255,.6)" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 42h17a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H78zM156 95h13a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-13z" fill={SHADE} />
    </>
  ),
  crate: (c: string) => (
    <>
      <path d="M26 104h148v96H26z" fill={INK} opacity=".55" />
      <path d="M18 100h164v26H18zM18 133h164v26H18zM18 166h164v26H18z" fill={c} />
      <path d="M18 100h16v100H18zM166 100h16v100h-16z" fill={c} />
      <path d="M18 100h16v100H18zM166 100h16v100h-16z" fill={SHADE} />
      <rect x="78" y="107" width="44" height="12" rx="6" fill={INK} />
      <path d="M52 100c-4-40 20-50 34-44-2 20 0 34-10 44zM92 100c0-30 10-52 40-56 6 24-2 44-14 56z" fill={LEAF} />
    </>
  ),
  cabinet: (c: string) => (
    <>
      <path d="M46 188h12v12H46zM142 188h12v12h-12z" fill={INK} />
      <rect x="34" y="14" width="132" height="176" rx="6" fill={c} />
      <path d="M42 24h56v156H42zM102 24h56v156h-56z" fill={SHINE} opacity=".5" />
      <path d="M52 38h36v5H52zM52 48h36v5H52zM112 38h36v5h-36zM112 48h36v5h-36z" fill={INK} opacity=".45" />
      <path d="M99 14h2v176h-2z" fill={INK} opacity=".5" />
      <rect x="88" y="92" width="6" height="24" rx="3" fill={BRASS} />
      <rect x="106" y="92" width="6" height="24" rx="3" fill={BRASS} />
    </>
  ),
  cushion: (c: string) => (
    <>
      <path d="M26 62c48 10 100 10 148 0-8 44-8 90 0 136-48-8-100-8-148 0 8-46 8-92 0-136z" fill={c} />
      <path d="M66 68c-4 42-4 84 0 125M134 68c4 42 4 84 0 125" fill="none" stroke={CREAM} strokeWidth="9" />
      <path d="m100 96 24 34-24 34-24-34z" fill={BRASS} />
      <path d="M146 66c10-1 19-2 28-4-8 44-8 90 0 136-10-2-19-3-28-4 6-42 6-86 0-128z" fill={SHADE} />
    </>
  ),
  throwBlanket: (c: string) => (
    <>
      <path d="M22 108h142a20 20 0 0 1 0 44H22z" fill={c} />
      <path d="M22 156h142a20 20 0 0 1 0 44H22z" fill={c} />
      <path d="M22 126h148M22 174h148" stroke={SHADE} strokeWidth="4" />
      <path d="M52 96h56v62H52z" fill={CREAM} />
      <path d="M52 108h56v7H52zM52 124h56v7H52zM52 140h56v7H52z" fill={c} />
      <path d="M22 108h142a20 20 0 0 1 14 6l-126 0-30 0z" fill={SHINE} opacity=".6" />
      <path d="M56 158v14M66 158v14M76 158v14M86 158v14M96 158v14M104 158v14" stroke={CREAM} strokeWidth="4" />
    </>
  ),
  towels: (c: string) => (
    <>
      <rect x="36" y="72" width="128" height="30" rx="14" fill={CREAM} />
      <rect x="30" y="104" width="140" height="30" rx="14" fill={c} />
      <rect x="30" y="136" width="140" height="30" rx="14" fill={CREAM} />
      <rect x="26" y="168" width="148" height="32" rx="15" fill={c} />
      <path d="M54 72h9v30h-9zM54 136h9v30h-9z" fill={c} />
      <path d="M50 104h9v30h-9zM50 168h9v32h-9z" fill={CREAM} />
      <path d="M38 87h126M32 119h136M32 151h136M28 184h144" stroke={SHADE} strokeWidth="3" />
    </>
  ),
  rug: (c: string) => (
    <>
      <path d="M66 24h72v168H66z" fill={c} />
      <path d="M66 50h72v12H66zM66 74h72v6H66zM66 136h72v6H66zM66 154h72v12H66z" fill={CREAM} />
      <path d="m102 88 18 20-18 20-18-20z" fill={BRASS} />
      <ellipse cx="102" cy="24" rx="36" ry="12" fill={CREAM} />
      <path d="M102 24m-24 0a24 7 0 1 0 48 0a17 5 0 1 0-34 0a10 3 0 1 0 20 0" fill="none" stroke={c} strokeWidth="4" />
      <path d="M120 34h18v158h-18z" fill={SHADE} />
      <path d="M70 192v8M80 192v8M90 192v8M100 192v8M110 192v8M120 192v8M130 192v8" stroke={CREAM} strokeWidth="5" />
    </>
  ),
  planter: (c: string) => (
    <>
      <path d="M100 130C92 90 60 60 34 62c2 34 28 62 66 68zM100 130c2-50 24-88 58-98 12 40-14 82-58 98z" fill={LEAF} />
      <path d="M100 130C78 96 76 48 98 12c24 34 26 80 2 118z" fill="#3f9a70" />
      <path d="M100 130V40M100 130c14-34 32-60 50-80M100 130C84 104 64 84 48 74" stroke={INK} strokeWidth="2.5" fill="none" opacity=".35" />
      <path d="M52 136h96l-12 64H64z" fill={c} />
      <path d="M120 136h28l-12 64h-24z" fill={SHADE} />
      <rect x="44" y="124" width="112" height="18" rx="5" fill={c} />
    </>
  ),
  vase: (c: string) => (
    <>
      <path d="M96 100C92 70 78 50 62 36M100 100V24M104 100c4-26 16-44 34-54" stroke={LEAF} strokeWidth="4" fill="none" />
      <circle cx="60" cy="34" r="15" fill="#f2b01e" />
      <circle cx="100" cy="20" r="17" fill="#f08a1c" />
      <circle cx="140" cy="44" r="15" fill="#f2b01e" />
      <circle cx="60" cy="34" r="5" fill="#a85b12" />
      <circle cx="100" cy="20" r="6" fill="#a85b12" />
      <circle cx="140" cy="44" r="5" fill="#a85b12" />
      <path d="M82 84h36c-4 22 34 34 34 70 0 22-10 36-24 46H72c-14-10-24-24-24-46 0-36 38-48 34-70z" fill={c} />
      <path d="M106 84h12c-4 22 34 34 34 70 0 22-10 36-24 46h-24c14-10 22-24 22-46 0-36-22-50-20-70z" fill={SHADE} />
      <rect x="76" y="80" width="48" height="9" rx="4" fill={INK} />
    </>
  ),
  clock: (c: string) => (
    <>
      <path d="M24 200v-14h152v14z" fill={WOOD_DARK} />
      <path d="M36 186v-72a64 64 0 0 1 128 0v72z" fill={c} />
      <path d="M138 62a64 64 0 0 1 26 52v72h-26z" fill={SHADE} />
      <circle cx="100" cy="116" r="46" fill={CREAM} stroke={BRASS} strokeWidth="5" />
      <path d="M100 78v8M100 146v8M62 116h8M130 116h8" stroke={INK} strokeWidth="4" />
      <path d="M100 116V90M100 116l18 12" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="116" r="5" fill={BRASS} />
    </>
  ),
  mirror: (c: string) => (
    <>
      <path d="M44 200V74a56 62 0 0 1 112 0v126z" fill={c} />
      <path d="M58 186V76a42 48 0 0 1 84 0v110z" fill="#cfe2e6" />
      <path d="M58 146l74-98c6 8 10 18 10 28l-84 110z" fill="#e8f3f5" />
      <path d="M144 48a56 62 0 0 1 12 26v126h-14V76c0-10 0-18 2-28z" fill={SHADE} />
    </>
  ),
} satisfies Record<string, (color: string) => ReactElement>;

export type ArtKey = keyof typeof drawings;

interface Props {
  art: ArtKey;
  /** Hex colour of the chosen option. */
  color: string;
  /** Give a label when the picture is the only thing naming the product. */
  label?: string;
}

export function ProductArt({ art, color, label }: Props) {
  return (
    <svg
      className="product-art"
      viewBox="0 0 200 200"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {drawings[art](color)}
    </svg>
  );
}
