"use client"

import { useMemo, type ReactNode } from 'react'
import { FIRST_VEHICLE_YEAR, MAKES, VEHICLES } from '@/data/vehicles'
import type { BookingRequest } from '@/lib/booking-api'
import { SearchSelect, type Option } from './SearchSelect'

const OTHER = '__other'
const NOT_SURE = 'not-sure'
// The API has the same limits.
const MAKE_MAX = 40
const MODEL_MAX = 60

const toOptions = (names: readonly string[]): Option[] => names.map((n) => ({ value: n, label: n }))
const OTHER_OPTION: Option = { value: OTHER, label: 'Other (type it)' }
const MAKE_OPTIONS = toOptions(MAKES)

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
  const years = useMemo(() => toOptions(Array.from({ length: latestYear - FIRST_VEHICLE_YEAR + 1 }, (_, i) => String(latestYear - i))), [latestYear])
  const otherMake = value.make === OTHER
  const otherModel = !otherMake && value.model === OTHER
  const models = useMemo(() => toOptions(VEHICLES[value.make] ?? []), [value.make])

  const modelBox = (
    <input
      required
      id={otherMake ? 'vehicle-model' : undefined}
      autoFocus={otherModel}
      aria-label="Type the model"
      placeholder="Type the model"
      autoComplete="off"
      maxLength={MODEL_MAX}
      value={value.modelText}
      onChange={(e) => onChange({ ...value, modelText: e.target.value })}
      className={inputClass}
      {...aria('vehicle.model')}
    />
  )

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="vehicle-make" className={labelClass}>
          Brand
        </label>
        <SearchSelect
          id="vehicle-make"
          value={value.make}
          options={MAKE_OPTIONS}
          pinned={OTHER_OPTION}
          placeholder="Choose or type a brand"
          // A new brand has different models, so the old model is cleared.
          onPick={(make, typed) => (make !== value.make || typed) && onChange({ ...value, make, makeText: typed.slice(0, MAKE_MAX), model: '', modelText: '' })}
          inputClass={inputClass}
          aria={otherMake ? undefined : aria('vehicle.make')}
        />
        {otherMake && (
          <input
            required
            autoFocus
            aria-label="Type the brand"
            placeholder="Type the brand"
            autoComplete="off"
            maxLength={MAKE_MAX}
            value={value.makeText}
            onChange={(e) => onChange({ ...value, makeText: e.target.value })}
            className={inputClass}
            {...aria('vehicle.make')}
          />
        )}
        {errText('vehicle.make')}
      </div>

      <div>
        <label htmlFor="vehicle-model" className={labelClass}>
          Model
        </label>
        {otherMake ? (
          modelBox
        ) : (
          <>
            <SearchSelect
              id="vehicle-model"
              value={value.model}
              options={models}
              pinned={OTHER_OPTION}
              placeholder={value.make === '' ? 'Choose a brand first' : 'Choose or type a model'}
              disabled={value.make === ''}
              onPick={(model, typed) => (model !== value.model || typed) && onChange({ ...value, model, modelText: typed.slice(0, MODEL_MAX) })}
              inputClass={inputClass}
              aria={otherModel ? undefined : aria('vehicle.model')}
            />
            {otherModel && modelBox}
          </>
        )}
        {errText('vehicle.model')}
      </div>

      <div>
        <label htmlFor="vehicle-year" className={labelClass}>
          Year made
        </label>
        <SearchSelect
          id="vehicle-year"
          value={value.year}
          options={years}
          pinned={{ value: NOT_SURE, label: 'Not sure' }}
          placeholder="Choose or type a year"
          numeric
          onPick={(year) => onChange({ ...value, year })}
          inputClass={inputClass}
          aria={aria('vehicle.year')}
        />
        {errText('vehicle.year')}
      </div>
    </div>
  )
}
