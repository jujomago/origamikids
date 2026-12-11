import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { LOCATION } from '../lib/location'

const TILE_SIZE = 256
const AREA_RADIUS_METERS = 125

function latLngToTilePoint(lat, lng, zoom) {
  const scale = 2 ** zoom
  const x = ((lng + 180) / 360) * scale
  const latRad = (lat * Math.PI) / 180
  const y =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * scale
  return { x, y }
}

function areaDiameterPx(lat, zoom, radiusMeters) {
  const metersPerPixel =
    (156543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoom
  return Math.round((radiusMeters * 2) / metersPerPixel)
}

export default function AreaMap() {
  const [zoom, setZoom] = useState(16)
  const [useOsmFallback, setUseOsmFallback] = useState(false)

  const { lat, lng } = LOCATION.areaCenter
  const { x, y } = latLngToTilePoint(lat, lng, zoom)
  const centerTileX = Math.floor(x)
  const centerTileY = Math.floor(y)
  const offsetX = (x - centerTileX) * TILE_SIZE
  const offsetY = (y - centerTileY) * TILE_SIZE
  const circleDiameter = areaDiameterPx(lat, zoom, AREA_RADIUS_METERS)

  const offsets = [-1, 0, 1]

  return (
    <div
      className="fold-grid relative h-64 w-full overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper-deep shadow-inner select-none sm:h-72"
      role="img"
      aria-label={`Mapa de la zona aproximada del taller en ${LOCATION.fullAddress}`}
    >
      {/* 3x3 slippy map tiles centered on the approximate zone */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[768px] w-[768px]"
        style={{
          transform: `translate(${-(TILE_SIZE + offsetX)}px, ${-(TILE_SIZE + offsetY)}px)`,
        }}
      >
        {offsets.map((dy) =>
          offsets.map((dx) => {
            const tx = centerTileX + dx
            const ty = centerTileY + dy
            const src = useOsmFallback
              ? `https://tile.openstreetmap.org/${zoom}/${tx}/${ty}.png`
              : `https://basemaps.cartocdn.com/rastertiles/voyager/${zoom}/${tx}/${ty}.png`

            return (
              <img
                key={`${zoom}-${dx}-${dy}`}
                src={src}
                alt=""
                width={TILE_SIZE}
                height={TILE_SIZE}
                loading="lazy"
                decoding="async"
                onError={() => {
                  if (!useOsmFallback) setUseOsmFallback(true)
                }}
                className="absolute max-w-none"
                style={{
                  left: (dx + 1) * TILE_SIZE,
                  top: (dy + 1) * TILE_SIZE,
                  width: TILE_SIZE,
                  height: TILE_SIZE,
                }}
              />
            )
          }),
        )}
      </div>

      {/* Approximate circular zone overlay (no exact pin) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-coral bg-sun/25 shadow-[0_0_0_6px_rgba(255,194,31,0.14)] transition-all duration-300"
        style={{
          width: `${circleDiameter}px`,
          height: `${circleDiameter}px`,
        }}
        aria-hidden="true"
      />

      {/* Zoom controls */}
      <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-xl border border-ink/15 bg-white/95 shadow-sm backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(17, z + 1))}
          disabled={zoom >= 17}
          aria-label="Acercar mapa"
          className="grid h-8 w-8 place-items-center text-ink transition-colors hover:bg-sun-tint disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="h-px bg-ink/10" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(15, z - 1))}
          disabled={zoom <= 15}
          aria-label="Alejar mapa"
          className="grid h-8 w-8 place-items-center text-ink transition-colors hover:bg-sun-tint disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Map attribution */}
      <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-white/85 px-1.5 py-0.5 text-[0.6rem] font-semibold text-ink-mute">
        © OpenStreetMap
      </span>
    </div>
  )
}
