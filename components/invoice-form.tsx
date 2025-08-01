import React from 'react'
import BasicDetails from './BasicDetails'
import ItemsList from './ItemsList'
import ContactDetails from './ContactDetails'
import TaxAndTotal from './TaxAndTotal'

const InvoiceForm = () => {
  return (
    <div className='space-y-6'>
      <BasicDetails />
      <ContactDetails />
      <ItemsList />
      <TaxAndTotal />
    </div>
  )
}

export default InvoiceForm
