import {
  coastPath,
  countyMapSize,
  countyShapes,
  officePoint,
} from '../../../constants/maps/CountyMapConstants';

const [officeX, officeY] = officePoint;
// Galveston's name lies over the water, and Waller is too narrow for a full-size one on a phone.
const labelClass = { Galveston: 'fill-white', Waller: 'text-[31px]' };
const label = `Map of the counties we work in: ${countyShapes.map((county) => county.name).join(', ')}. Our office is in Harris County, near Clear Lake and Galveston Bay.`;

/** The service area as slabs of concrete against the Gulf. The coast runs past the drawing's own box. */
export default function CountyMap({ className = '' }) {
  return (
    <svg
      viewBox={`0 0 ${countyMapSize.width} ${countyMapSize.height}`}
      role="img"
      aria-label={label}
      className={`overflow-visible ${className}`}
    >
      <path d={coastPath} className="fill-night" />
      <g className="fill-slab stroke-night" strokeWidth="7" strokeLinejoin="round">
        {countyShapes.map((county) => (
          <path key={county.name} d={county.path} />
        ))}
      </g>
      <g
        textAnchor="middle"
        className="fill-ink font-display text-[36px] font-semibold lg:text-[34px]"
      >
        {countyShapes.map(({ name, at: [x, y] }) => (
          <text key={name} x={x} y={y} className={labelClass[name]}>
            {name}
          </text>
        ))}
      </g>
      <path
        d={`M${officeX} ${officeY}L790 416H845`}
        className="fill-none stroke-brass"
        strokeWidth="3"
      />
      <circle cx={officeX} cy={officeY} r="11" className="fill-ink stroke-brass" strokeWidth="5" />
      <text x="857" y="425" className="fill-white text-[32px] font-semibold lg:text-[24px]">
        Our office
      </text>
    </svg>
  );
}
