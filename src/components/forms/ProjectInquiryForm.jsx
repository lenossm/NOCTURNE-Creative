import { useState } from 'react'
import { budgetRanges, projectTypes, timelineOptions } from '../../data/services'

const initial = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  timeline: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email.'
  if (!values.projectType) errors.projectType = 'Select a project type.'
  if (!values.timeline) errors.timeline = 'Select a timeline.'
  if (!values.message.trim() || values.message.trim().length < 20) {
    errors.message = 'Tell us a little more (20+ characters).'
  }
  return errors
}

export default function ProjectInquiryForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="border-t border-[var(--line)] pt-8" role="status">
        <p className="type-h3 mb-4">Inquiry prepared.</p>
        <p className="type-body max-w-[42ch] text-[var(--text-muted)]">
          This is a demo success state — no message was sent to a server. For a live handoff, email{' '}
          <a href="mailto:studio@nocturne.example" className="underline" data-cursor="link">
            studio@nocturne.example
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Field label="Name" name="name" value={values.name} onChange={onChange} error={errors.name} required />
        <Field
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={onChange}
          error={errors.email}
          required
        />
        <SelectField
          label="Project Type"
          name="projectType"
          value={values.projectType}
          onChange={onChange}
          error={errors.projectType}
          options={projectTypes}
          required
        />
        <SelectField
          label="Timeline"
          name="timeline"
          value={values.timeline}
          onChange={onChange}
          error={errors.timeline}
          options={timelineOptions}
          required
        />
        <SelectField
          label="Budget"
          name="budget"
          value={values.budget}
          onChange={onChange}
          options={budgetRanges}
          className="md:col-span-2"
        />
        <Field
          label="Message"
          name="message"
          value={values.message}
          onChange={onChange}
          error={errors.message}
          textarea
          required
          className="md:col-span-2"
        />
      </div>

      <button
        type="submit"
        className="type-nav inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        data-cursor="link"
      >
        Send inquiry →
      </button>
    </form>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  textarea = false,
  required = false,
  className = '',
}) {
  const id = `field-${name}`
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <div className={className}>
      <label htmlFor={id} className="type-meta mb-3 block text-[var(--text-dim)]">
        {label}
        {required ? ' *' : ''}
      </label>
      <Comp
        id={id}
        name={name}
        type={textarea ? undefined : type}
        value={value}
        onChange={onChange}
        rows={textarea ? 5 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full border-0 border-b border-[var(--line)] bg-transparent py-3 outline-none transition-[border-color] focus:border-[var(--accent)]"
      />
      {error ? (
        <p id={`${id}-error`} className="type-caption mt-2 text-[var(--accent)]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function SelectField({ label, name, value, onChange, error, options, required = false, className = '' }) {
  const id = `field-${name}`
  return (
    <div className={className}>
      <label htmlFor={id} className="type-meta mb-3 block text-[var(--text-dim)]">
        {label}
        {required ? ' *' : ''}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full appearance-none border-0 border-b border-[var(--line)] bg-transparent py-3 outline-none transition-[border-color] focus:border-[var(--accent)]"
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} className="type-caption mt-2 text-[var(--accent)]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
