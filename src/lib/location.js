export const LOCATION = {
  street: 'Av. Belgrano, cerca de Calle G. Arnold',
  neighborhood: 'Barrio Juan XXIII',
  city: 'Tarija, Bolivia',
  shortLabel: 'Barrio Juan XXIII, Tarija',
  fullAddress: 'Av. Belgrano y Calle G. Arnold, Barrio Juan XXIII, Tarija',
  // Centro aproximado del área de referencia (sin pin exacto)
  areaCenter: {
    lat: -21.54,
    lng: -64.7162,
  },
}

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Av. Belgrano y Calle Godofredo Arnold, Barrio Juan XXIII, Tarija, Bolivia',
)}`
