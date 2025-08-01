import { Label } from "@radix-ui/react-label"
import { Input } from "./ui/input"

const InovoiceItem = () => {
  return (
    <div className="grid grid-cols-12 gap-4 border rounded-lg">
        <div className="col-span-5">
            <Label>Description</Label>
            <Input
                
            />
        </div>
        <div className="col-span-2">one</div>
        <div className="col-span-2">one</div>
        <div className="col-span-2">one</div>
        <div className="col-span-1">one</div>
    </div>
  )
}

export default InovoiceItem
