import { useInvoice } from '@/context/invoice-context';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from '@radix-ui/react-label'

const ContactDetails = () => {

    const { invoice, updateInvoice } = useInvoice();
    
  return (
    <Card>
        <CardHeader>
            <CardTitle>From & TO</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className='space-y-4'>
                <h3 className='font-medium'>From (Your Details)</h3>
                <Label htmlFor="fromName">Name</Label>  
                <Input id="fromName" value={invoice.fromName} onChange={(e) => updateInvoice({ fromName: e.target.value })} placeholder='Your or Company Name'/>
                <div>
                    <Label htmlFor="fromEamil">Email</Label>  
                    <Input id="fromEamil" value={invoice.fromEmail} onChange={(e) => updateInvoice({ fromEmail: e.target.value })} placeholder="your@email.com" type="email" />
                </div>
            </div>
            <div className='space-y-4'>
                <h3 className='font-medium'>TO (Client Details)</h3>
                <Label htmlFor="toName">Name</Label>  
                <Input id="toName" value={invoice.toName} onChange={(e) => updateInvoice({ toName: e.target.value })} placeholder='Client Name or Company' />
                <div>
                    <Label htmlFor="toEamil">Email</Label>  
                    <Input id="toEamil" value={invoice.toEmail} onChange={(e) => updateInvoice({ toEmail: e.target.value })} placeholder="client@email.com" type="email" />
                </div>
            </div>
        </CardContent>
    </Card>
  )
}

export default ContactDetails
