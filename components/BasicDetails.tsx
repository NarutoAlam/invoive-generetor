import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";
import { useInvoice } from "@/context/invoice-context";

const BasicDetails = () => {
    const { invoice, updateInvoice } = useInvoice();
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNumber">Invoice Number</Label>  
                  <Input 
                  value={invoice.invoiceNumber} 
                  id="invoiceNumber" 
                  onChange={(e) => updateInvoice({ invoiceNumber: e.target.value })}
                />
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>  
                  <Input 
                  id="date" 
                  type="date" 
                  value={invoice.date} 
                  onChange={(e) => updateInvoice({ date: e.target.value })}
                />
                </div>
            </CardContent>
        </Card>
    );
};

export default BasicDetails;
