/**
 * The site's signature element: a technical "dimension line" divider,
 * echoing the tick-marked measurement lines used on architectural
 * drawings. Used to separate labeled sections throughout the site.
 */
export default function DimDivider({ label }) {
  return (
    <div className="dim-divider" role="presentation">
      <span className="dim-line" />
      {label && <span className="dim-label">{label}</span>}
      <span className="dim-line" />
    </div>
  );
}
