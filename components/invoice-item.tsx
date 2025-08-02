import { Label } from "@radix-ui/react-label"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Trash2 } from "lucide-react"
import { InvoiceItem } from "@/types/invoice";
import { useInvoice } from "@/context/invoice-context";

interface InvoiceItemProps {
  item: InvoiceItem;
  index: number;
  canRemove: boolean;
}

export default function InovoiceItem({
  item,
  index,
  canRemove
}: InvoiceItemProps) {

  const handelQuantityChange = (value: string) => {
    if (value === "") {
      updateItem(index, "quantity", "");
    }else {
      const numValue = parseInt(value);
      if (!isNaN(numValue) && numValue >= 0) {
        updateItem(index, "quantity", numValue);
      }
    }
  }

  const handelQuantityBlur = () => {
    if (item.quantity === "" || item.quantity === 0) {
      updateItem(index, "quantity", 1);
    }
  }

  const handelRateChange = (value: string) => {
    if (value === "") {
      updateItem(index, "rate", "");
    } else {
      const rate = parseFloat(value);
      if (!isNaN(rate)) {
        updateItem(index, "rate", rate);
      }
    }
  }

  const handelRateBlur = () => {
    if (item.rate === "" || item.rate === 0) {
      updateItem(index, "rate", 0);
    }
  }

  const { removeItem, updateItem } = useInvoice();

  return (
    <div className="grid grid-cols-12 p-4 gap-4 border rounded-lg">
        <div className="col-span-5">
            <Label>Description</Label>
            <Input
                placeholder="Item description"
                value={item.description}
                onChange={(e) => {
                    updateItem(index, "description", e.target.value);
                }}
                onBlur={handelQuantityBlur}
            />
        </div>
        <div className="col-span-2">
          <Label>Quantity</Label>
            <Input
                type="number" min={'0'}
                value={item.quantity}
                onChange={(e) => {
                    handelQuantityChange(e.target.value);
                }}
            />
        </div>
        <div className="col-span-2">
          <Label>Rate ($)</Label>
            <Input
                type="number" min={'0'} step={'0.01'}
                value={item.rate}
                onChange={(e) => {
                    handelRateChange(e.target.value);
                }}
                onBlur={handelRateBlur}
            />
        </div>
        <div className="col-span-2">
          <Label>Amount</Label>
            <div className="h-10 px-3 py-2 bg-gray-50 border rounded-md flex items-center">
              ${typeof item.amount === 'number' ? item.amount.toFixed(2) : "0.00"}
            </div>
        </div>
        <div className="col-span-1 flex items-end">
          <Button 
          variant={"outline"}
          size={"icon"}
          onClick={() => removeItem(index)}
          disabled={!canRemove}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
    </div>
  )
}