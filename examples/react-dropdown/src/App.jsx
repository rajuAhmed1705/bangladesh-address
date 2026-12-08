import { useState, useMemo } from 'react'
import {
  allDivision,
  allDivisionBn,
  districtsOf,
  districtsOfBn,
  upazilasOf,
  thanasOf,
} from '@bangladeshi/bangladesh-address'
// Only for the line at the bottom of the demo. An address form does not need it.
import { version } from '@bangladeshi/bangladesh-address/package.json'
import './App.css'

// The name an option shows, for the value that is selected
const labelOf = (options, value) =>
  options.find((option) => option.value === value)?.label

const App = () => {
  const [language, setLanguage] = useState('en')
  const [division, setDivision] = useState('')
  const [district, setDistrict] = useState('')
  const [upazila, setUpazila] = useState('')
  const [thana, setThana] = useState('')

  const bengali = language === 'bn'

  // Every option keeps the English name as its value and shows the name in the
  // chosen language. So the selection stays when the language changes, and the
  // English name can be passed to the other functions of the package.

  // For divisions and districts, the Bengali list has the same order as the
  // English one
  const divisionOptions = useMemo(() => {
    const namesBn = allDivisionBn()
    return allDivision().map((name, i) => ({
      value: name,
      label: bengali ? namesBn[i] : name,
    }))
  }, [bengali])

  // Reload options whenever the parent selection changes
  const districtOptions = useMemo(() => {
    if (!division) return []
    const namesBn = districtsOfBn(division)
    return districtsOf(division).map((name, i) => ({
      value: name,
      label: bengali ? namesBn[i] : name,
    }))
  }, [division, bengali])

  // Upazila and thana objects have both names. In the types the Bengali name
  // is optional, so the English name is the fallback.
  const upazilaOptions = useMemo(
    () =>
      district
        ? upazilasOf(district).map((item) => ({
            value: item.upazila,
            label: (bengali && item.upazilaBn) || item.upazila,
          }))
        : [],
    [district, bengali],
  )
  const thanaOptions = useMemo(
    () =>
      district
        ? thanasOf(district).map((item) => ({
            value: item.thana,
            label: (bengali && item.thanaBn) || item.thana,
          }))
        : [],
    [district, bengali],
  )

  const onDivisionChange = (e) => {
    const value = e.target.value
    setDivision(value)
    setDistrict('')
    setUpazila('')
    setThana('')
  }

  const onDistrictChange = (e) => {
    const value = e.target.value
    setDistrict(value)
    setUpazila('')
    setThana('')
  }

  const onUpazilaChange = (e) => {
    setUpazila(e.target.value)
    setThana('')
  }

  const onThanaChange = (e) => {
    setThana(e.target.value)
    setUpazila('')
  }

  const dropdown = (options, value, onChange) => ({
    value,
    onChange,
    disabled: options.length === 0,
  })

  // lang tells screen readers and browsers which language a name is in
  const renderOptions = (options) =>
    options.map(({ value, label }) => (
      <option key={value} value={value} lang={language}>
        {label}
      </option>
    ))

  const selected = (title, options, value) =>
    value && (
      <span>
        {title}: <span lang={language}>{labelOf(options, value)}</span>
      </span>
    )

  return (
    <div className="card">
      <div className="header">
        <h1>Bangladesh Address - Cascading Dropdown</h1>
        <div className="language" role="group" aria-label="Language of the names">
          <button
            type="button"
            aria-pressed={!bengali}
            onClick={() => setLanguage('en')}
          >
            English
          </button>
          <button
            type="button"
            aria-pressed={bengali}
            onClick={() => setLanguage('bn')}
          >
            Bengali
          </button>
        </div>
      </div>

      <div className="row">
        <label>
          Division
          <select {...dropdown(divisionOptions, division, onDivisionChange)}>
            <option value="">Choose...</option>
            {renderOptions(divisionOptions)}
          </select>
        </label>

        <label>
          District
          <select {...dropdown(districtOptions, district, onDistrictChange)}>
            <option value="">Choose...</option>
            {renderOptions(districtOptions)}
          </select>
        </label>

        <label>
          Upazila
          <select {...dropdown(upazilaOptions, upazila, onUpazilaChange)}>
            <option value="">Choose...</option>
            {renderOptions(upazilaOptions)}
          </select>
        </label>

        {thanaOptions.length > 0 && (
          <label>
            Thana
            <select {...dropdown(thanaOptions, thana, onThanaChange)}>
              <option value="">Choose...</option>
              {renderOptions(thanaOptions)}
            </select>
          </label>
        )}
      </div>

      <div className="result">
        {selected('Division', divisionOptions, division)}
        {selected('District', districtOptions, district)}
        {selected('Upazila', upazilaOptions, upazila)}
        {selected('Thana', thanaOptions, thana)}
      </div>

      <footer>
        Data from{' '}
        <a href="https://www.npmjs.com/package/@bangladeshi/bangladesh-address">
          @bangladeshi/bangladesh-address
        </a>{' '}
        {version}. See the{' '}
        <a href="https://github.com/rajuAhmed1705/bangladesh-address/tree/master/examples/react-dropdown">
          source of this example
        </a>
        .
      </footer>
    </div>
  )
}

export default App
