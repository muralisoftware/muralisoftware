import React from 'react';
import { Box } from '@mui/material';

export const HeroIllustration = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: '340px', sm: '420px', md: '480px', lg: '520px' },
        mx: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80%',
          height: '80%',
          background: 'radial-gradient(circle, rgba(197, 155, 39, 0.12) 0%, rgba(15, 44, 89, 0.08) 50%, transparent 75%)',
          borderRadius: '50%',
          filter: 'blur(35px)',
          zIndex: 0,
          pointerEvents: 'none'
        }
      }}
    >
      <Box
        component="svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 520"
        fill="none"
        sx={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 1,
          filter: 'drop-shadow(0 15px 35px rgba(15, 44, 89, 0.10))'
        }}
      >
        <defs>
          <linearGradient id="navy" x1="100" y1="50" x2="500" y2="480" gradientUnits="userSpaceOnUse">
            <stop stopColor="#18365B" />
            <stop offset="1" stopColor="#07172D" />
          </linearGradient>
          <linearGradient id="gold" x1="100" y1="50" x2="500" y2="480" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE5A0" />
            <stop offset="0.5" stopColor="#D9AA45" />
            <stop offset="1" stopColor="#A97922" />
          </linearGradient>
        </defs>

        {/* Decorative orbit */}
        <circle
          cx="300"
          cy="260"
          r="215"
          stroke="#D9AA45"
          strokeWidth="1.5"
          opacity=".25"
          strokeDasharray="5 9"
          className="hero-orbit-ring"
        />
        <circle cx="300" cy="260" r="185" stroke="#17365B" strokeWidth="2" opacity=".25" />

        {/* Connection dots */}
        <g fill="#D9AA45" className="hero-dot">
          <circle cx="180" cy="125" r="3" />
          <circle cx="410" cy="125" r="3" />
          <circle cx="145" cy="255" r="3" />
          <circle cx="455" cy="255" r="3" />
          <circle cx="185" cy="385" r="3" />
          <circle cx="415" cy="385" r="3" />
        </g>

        {/* Technology language cards */}
        <g fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="17">
          {/* PHP */}
          <g className="hero-badge-1">
            <rect x="55" y="105" width="100" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" strokeWidth="1.5" />
            <text x="105" y="132" textAnchor="middle" fill="#F5D78D">PHP</text>
          </g>

          {/* Python */}
          <g className="hero-badge-2">
            <rect x="230" y="30" width="105" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="282" y="57" textAnchor="middle" fill="#F5D78D">Python</text>
          </g>

          {/* React */}
          <g className="hero-badge-3">
            <rect x="445" y="105" width="100" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="495" y="132" textAnchor="middle" fill="#F5D78D">React</text>
          </g>

          {/* Laravel */}
          <g className="hero-badge-2">
            <rect x="25" y="235" width="105" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="77" y="262" textAnchor="middle" fill="#F5D78D">Laravel</text>
          </g>

          {/* Next.js */}
          <g className="hero-badge-1">
            <rect x="470" y="235" width="105" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="522" y="262" textAnchor="middle" fill="#F5D78D">Next.js</text>
          </g>

          {/* MySQL */}
          <g className="hero-badge-3">
            <rect x="65" y="365" width="95" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="112" y="392" textAnchor="middle" fill="#F5D78D">MySQL</text>
          </g>

          {/* Odoo */}
          <g className="hero-badge-1">
            <rect x="440" y="365" width="100" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="490" y="392" textAnchor="middle" fill="#F5D78D">Odoo</text>
          </g>

          {/* JavaScript */}
          <g className="hero-badge-2">
            <rect x="245" y="435" width="110" height="43" rx="10" fill="url(#navy)" stroke="#D9AA45" />
            <text x="300" y="462" textAnchor="middle" fill="#F5D78D">JavaScript</text>
          </g>
        </g>

        {/* Floating code symbols */}
        <g fill="#D9AA45" fontFamily="Arial,sans-serif" fontSize="25" fontWeight="bold">
          <text x="175" y="190" className="hero-symbol">&lt;/&gt;</text>
          <text x="395" y="190" className="hero-symbol" style={{ animationDelay: '1.2s' }}>{"{ }"}</text>
          <text x="165" y="330" className="hero-symbol" style={{ animationDelay: '2.1s' }}>01</text>
          <text x="415" y="330" className="hero-symbol" style={{ animationDelay: '0.6s' }}>01</text>
        </g>

        {/* Small stars */}
        <g fill="#D9AA45">
          <path d="M300 82 L304 91 L313 95 L304 99 L300 108 L296 99 L287 95 L296 91Z" className="hero-star-1" />
          <path d="M112 185 L115 192 L122 195 L115 198 L112 205 L109 198 L102 195 L109 192Z" className="hero-star-2" />
          <path d="M485 180 L488 187 L495 190 L488 193 L485 200 L482 193 L475 190 L482 187Z" className="hero-star-3" />
        </g>

        {/* Developer character & Laptop */}
        <g className="hero-dev-figure">
          {/* Person's hair and head */}
          <path d="M258 153 Q257 99 300 96 Q346 96 348 153 L343 185 L263 185Z" fill="#101E32" />
          <path d="M269 147 Q270 110 301 108 Q333 108 337 147 L332 181 Q321 199 300 199 Q278 194 271 178Z" fill="#DCA979" />
          <path d="M269 146 Q268 110 300 104 Q331 104 340 136 L330 132 Q311 129 296 119 Q286 137 269 146Z" fill="#101E32" />

          {/* Neck */}
          <path d="M285 185 L285 211 L315 211 L315 185Z" fill="#C98E5A" />

          {/* Body / shirt */}
          <path d="M248 210 Q273 195 285 195 L315 195 Q338 199 355 218 L385 319 L216 319 L242 224Z" fill="url(#navy)" stroke="#D9AA45" strokeWidth="2" />
          <path d="M285 198 L300 222 L315 198" stroke="#D9AA45" strokeWidth="2.5" />
          <path d="M300 222 L300 285" stroke="#D9AA45" strokeWidth="2" />

          {/* Left arm */}
          <path d="M250 220 Q225 242 220 275 L270 301 L289 276 L266 256 L281 226Z" fill="#17365B" stroke="#D9AA45" strokeWidth="2" />
          <path d="M220 275 Q206 288 219 302 Q234 309 249 292 L270 301 L289 276" fill="#DCA979" />

          {/* Right arm */}
          <path d="M350 220 Q376 243 375 272 L337 299 L318 278 L343 254 L329 228Z" fill="#17365B" stroke="#D9AA45" strokeWidth="2" />
          <path d="M375 272 Q391 286 376 302 Q362 308 347 291 L337 299 L318 278" fill="#DCA979" />

          {/* Laptop screen */}
          <rect x="190" y="270" width="220" height="139" rx="12" fill="url(#navy)" stroke="url(#gold)" strokeWidth="4" />
          <rect x="202" y="282" width="196" height="115" rx="5" fill="#08172B" />

          {/* Laptop code */}
          <g strokeLinecap="round" strokeWidth="3">
            <path d="M220 304 H255 M220 320 H278 M220 336 H250 M220 352 H275 M220 368 H245" stroke="#D9AA45" />
            <path d="M270 304 H310 M290 320 H365 M263 336 H340 M290 352 H355 M260 368 H330" stroke="#517BA4" />
          </g>
          <circle cx="210" cy="289" r="2.5" fill="#D9AA45" />
          <circle cx="220" cy="289" r="2.5" fill="#D9AA45" />
          <circle cx="230" cy="289" r="2.5" fill="#D9AA45" />

          {/* Hands on laptop */}
          <path d="M270 292 Q280 282 291 292 L305 303 Q312 310 302 317 L284 311 L271 305Z" fill="#DCA979" />
          <path d="M320 292 Q331 283 340 294 L351 304 Q358 314 345 319 L328 311 L316 304Z" fill="#DCA979" />

          {/* Laptop base */}
          <path d="M177 411 H423 L440 426 Q442 432 430 434 H170 Q158 432 162 426Z" fill="url(#navy)" stroke="#D9AA45" strokeWidth="2" />
          <path d="M260 416 H340" stroke="#D9AA45" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </Box>
    </Box>
  );
};

export default HeroIllustration;
