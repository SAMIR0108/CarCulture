import React from 'react'

export default function PageFrame({ pageFile }) {
  const src = `/Carculture/${pageFile}`
  return (
    <div className="iframe-wrapper">
      <iframe title={pageFile} src={src} frameBorder="0" loading="lazy"></iframe>
    </div>
  )
}