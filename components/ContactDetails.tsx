import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from '@radix-ui/react-label'

const ContactDetails = () => {
  return (
    <Card>
        <CardHeader>
            <CardTitle>From & TO</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className='space-y-4'>
                <h3 className='font-medium'>From (Your Details)</h3>
                <Label htmlFor="fromName">Name</Label>  
                <Input id="fromName" placeholder='Your or Company Name'/>
                <div>
                    <Label htmlFor="fromEamil">Email</Label>  
                    <Input id="fromEamil" placeholder="your@email.com" type="email" />
                </div>
            </div>
            <div className='space-y-4'>
                <h3 className='font-medium'>TO (Client Details)</h3>
                <Label htmlFor="toName">Date</Label>  
                <Input id="toName" />
                <div>
                    <Label htmlFor="toEamil">Email</Label>  
                    <Input id="toEamil" placeholder="client@email.com" type="email" />
                </div>
            </div>
        </CardContent>
    </Card>
  )
}

export default ContactDetails
