"use client"

import { useMemo, type ReactNode } from 'react'
import { FIRST_VEHICLE_YEAR, MAKES, VEHICLES } from '@/data/vehicles'
import type { BookingRequest } from '@/lib/booking-api'

const OTHER = '__other'
const NOT_SURE = 'not-sure'

export type VehicleChoice = { make: string; makeText: string; model: string; modelText: string; year: string }
export const NO_VEHICLE: VehicleChoice = { make: '', makeText: '', model: '', modelText: '', year: '' }

/** What the API expects. An unanswered year is undefined; "Not sure" is null. */
export function toVehicle(v: VehicleChoice): BookingRequest['vehicle'] {
  return {
    make: (v.make === OTHER ? v.makeText : v.make).trim(),
    model: (v.make === OTHER || v.model === OTHER ? v.modelText : v.model).trim(),
    year: v.year === '' ? undefined : v.year === NOT_SURE ? null : Number(v.year),
  }
}

/** Brand, model and year. Picking "Other" for the brand or model shows a box to type it in. */
export function VehicleFields({
  value,
  onChange,
  latestYear,
  labelClass,
  inputClass,
  aria,
  errText,
}: {
  value: VehicleChoice
  onChange: (v: VehicleChoice) => void
  latestYear: number
  labelClass: string
  inputClass: string
  aria: (key: string) => Record<string, unknown>
  errText: (key: string) => ReactNode
}) {
  const years = useMemo(() => Array.from({ length: latestYear - FIRST_VEHICLE_YEAR + 1 }, (_, i) => String(latestYear - i)), [latestYear])
  const otherMake = value.make === OTHER
  const otherModel = !otherMake && value.model === OTHER
  const models = VEHICLES[value.make] ?? []

  const modelBox = (
    <input
      required
      aria-label="Type the model"
      placeholder="Type the model"
      autoComplete="off"
      maxLength={60}
      value={value.modelText}
      onChange={(e) => onChange({ ...value, modelText: e.target.value })}
      className={inputClass}
      {...aria('vehicle.model')}
    />
  )

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label className={labelClass}>
          Brand
          <select
            required
            value={value.make}
            // A new brand has different models, so the old model is cleared.
            onChange={(e) => onChange({ ...value, make: e.target.value, model: '', modelText: '' })}
            className={inputClass}
            {...(otherMake ? {} : aria('vehicle.make'))}
          >
            <option value="" disabled>
              Choose a brand
            </option>
            {MAKES.map((m) => (
              <option key={m}>{m}</option>
            ))}
            <option value={OTHER}>Other (type it)</option>
          </select>
        </label>
        {otherMake && (
          <input
            required
            aria-label="Type the brand"
            placeholder="Type the brand"
            autoComplete="off"
            maxLength={40}
            value={value.makeText}
            onChange={(e) => onChange({ ...value, makeText: e.target.value })}
            className={inputClass}
            {...aria('vehicle.make')}
          />
        )}
        {errText('vehicle.make')}
      </div>

      <div>
        {otherMake ? (
          <label className={labelClass}>
            Model
            {modelBox}
          </label>
        ) : (
          <>
            <label className={labelClass}>
              Model
              <select
                required
                disabled={value.make === ''}
                value={value.model}
                onChange={(e) => onChange({ ...value, model: e.target.value, modelText: '' })}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-50`}
                {...(otherModel ? {} : aria('vehicle.model'))}
              >
                <option value="" disabled>
                  {value.make === '' ? 'Choose a brand first' : 'Choose a model'}
                </option>
                {models.map((m) => (
                  <option key={m}>{m}</option>
                ))}
                <option value={OTHER}>Other (type it)</option>
              </select>
            </label>
            {otherModel && modelBox}
          </>
        )}
        {errText('vehicle.model')}
      </div>

      <div>
        <label className={labelClass}>
          Year made
          <select required value={value.year} onChange={(e) => onChange({ ...value, year: e.target.value })} className={inputClass} {...aria('vehicle.year')}>
            <option value="" disabled>
              Choose a year
            </option>
            <option value={NOT_SURE}>Not sure</option>
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        {errText('vehicle.year')}
      </div>
    </div>
  )
}
