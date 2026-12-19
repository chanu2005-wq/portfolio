import { useState } from 'react';
import './CloudLoader.css';

let svgIdCounter = 0;

export default function CloudLoader({ text = 'Loading', size = 48, speed = 1 }) {
  const [svgId] = useState(() => `cloud-loader-${++svgIdCounter}`);

  return (
    <div className="cloud-loader-wrapper" style={{ '--cl-size': `${size}px`, '--cl-speed': `${speed}s` }}>
      <svg
        id={svgId}
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="cloud-loader-svg"
        role="status"
        aria-label={text}
        aria-busy="true"
      >
        <defs>
          <filter id={`${svgId}-blur`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <mask id={`${svgId}-mask`}>
            <rect width="200" height="200" fill="white" />
          </mask>
        </defs>

        {/* Background lines */}
        <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="20;180;20" dur={`${speed * 1.5}s`} repeatCount="indefinite" />
        </line>
        <line x1="60" y1="140" x2="140" y2="140" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="x2" values="60;140;60" dur={`${speed * 1.2}s`} repeatCount="indefinite" />
        </line>

        {/* Rotating arrows */}
        <g transform="translate(100, 100)">
          <path
            d="M-20,-20 L0,-30 L20,-20 M0,-30 L0,0"
            stroke="#3B82F6"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          >
            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur={`${speed * 2}s`} repeatCount="indefinite" />
          </path>
          <path
            d="M-20,20 L0,30 L20,20 M0,30 L0,0"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          >
            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur={`${speed * 2.5}s`} repeatCount="indefinite" />
          </path>
        </g>

        {/* Animated cloud shapes */}
        <g filter={`url(#${svgId}-blur)`}>
          <circle cx="60" cy="70" r="24" fill="#FFFFFF" opacity="0.9">
            <animate attributeName="cy" values="70;55;70" dur={`${speed * 3}s`} repeatCount="indefinite" />
          </circle>
          <circle cx="90" cy="60" r="30" fill="#FFFFFF" opacity="0.85">
            <animate attributeName="cx" values="90;105;90" dur={`${speed * 3.5}s`} repeatCount="indefinite" />
          </circle>
          <circle cx="120" cy="75" r="22" fill="#FFFFFF" opacity="0.8">
            <animate attributeName="cy" values="75;60;75" dur={`${speed * 2.8}s`} repeatCount="indefinite" />
          </circle>
          <circle cx="40" cy="110" r="20" fill="#60A5FA" opacity="0.7">
            <animate attributeName="cx" values="40;55;40" dur={`${speed * 4}s`} repeatCount="indefinite" />
          </circle>
          <circle cx="150" cy="120" r="18" fill="#3B82F6" opacity="0.65">
            <animate attributeName="cx" values="150;135;150" dur={`${speed * 4.5}s`} repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
      {text && (
        <p className="cloud-loader-text">{text}</p>
      )}
    </div>
  );
}
