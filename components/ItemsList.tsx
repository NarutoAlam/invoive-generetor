import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import { describe } from 'node:test'
import InovoiceItem from './invoice-item'

export const items = [
  {
    id: '1',
    description: 'Website Design',
    quantity: 1,
    rate: 500,
    amount: 500
  },
  {
    id: '2',
    description: 'Hosting (12 months)',
    quantity: 1,
    rate: 120,
    amount: 120
  }
]
const ItemsList = () => {

  const addItem = () => {}

  return (
    <Card>
      <CardHeader className='flex flex-row item-center justify-between'>
        <CardTitle>Items List</CardTitle>
        <Button onClick={addItem} size={'sm'}>
            <Plus className='w-4 h-4 mr-2' />
            Add Item
        </Button>
      </CardHeader>
      <CardContent className='space-y-4'>
        {items.map((item, index) => (
          <InovoiceItem 
            key={item.id}
            item={item}
            index={index}
            canRemove={items.length > 1}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export default ItemsList
