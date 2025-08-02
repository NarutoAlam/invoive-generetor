import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Label } from '@radix-ui/react-label'
import { Input } from './ui/input'    
import { useInvoice } from '@/context/invoice-context';

const TaxAndTotal = () => {

  const { invoice, updateInvoice } = useInvoice();

  const handelTaxRateChange = (value: string) => {
    if (value === "") {
      updateInvoice({ taxRate: "" });
    } else {
      const taxRate = Number.parseFloat(value);
      if (!isNaN(taxRate) && taxRate >= 0 && taxRate <= 100) {
        updateInvoice({ taxRate });
      }
    }
  }

  const handelTaxRateBlur = () => {
    if (invoice.taxRate === "" || isNaN(Number(invoice.taxRate))) {
      updateInvoice({ taxRate: 0 });
    }
  }

  return ( 

    <Card>
      <CardHeader>
        <CardTitle>Tax and Total</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor='taxRate'>Tax Rate (%)</Label> 
          <Input 
          id='taxRate' 
          type='number' 
          min={0} 
          max={100} 
          step={0.01} 
          value={invoice.taxRate} 
          onChange={(e) => handelTaxRateChange(e.target.value)} 
          onBlur={handelTaxRateBlur}
        />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p>Subtotal</p>
            <p>${invoice.subtotal.toFixed(2)}</p>  
          </div>
          <div className="flex items-center justify-between">
            <p>Tax ({typeof invoice.taxRate === "number" ? invoice.taxRate : 0}%)</p>
            <p>${invoice.taxAmount.toFixed(2)}</p>
          </div>
          <div className="flex items-center justify-between font-bold text-lg pt-2">
            <p>Total</p>
            <p>${invoice.total.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TaxAndTotal
