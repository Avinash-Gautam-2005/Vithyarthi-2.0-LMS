import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

function FormControls({ formControls = [], formData, setFormData }) {
  function renderComponentByType(getControlItem) {
    let element = null;
    const currentControlItemValue=formData[getControlItem.name] || "";
    // const currentControlItemValue = formData[getControlItem.name] || "";

    switch (getControlItem.componentType) {
      case "input":
        element = (
          <Input
            className="rounded-[0.4rem] border-amber-50"
            id={getControlItem.name}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            type={getControlItem.type}
            value={currentControlItemValue}
            onChange={(event)=>setFormData({
              ...formData,
              [getControlItem.name]: event.target.value,
            })} 
          />
        );
        break;
      case "select":
        element = (
          <Select
          onValueChange={(value)=> setFormData({
            ...formData,
            [getControlItem.name]: value,
          })}
          value={currentControlItemValue}
          >
            <SelectTrigger className="w-full rounded-[0.4rem] border-amber-50">
              <SelectValue placeholder={getControlItem.label}  />
            </SelectTrigger>
            <SelectContent className="bg-gray-100 rounded-[0.3rem] border-amber-50">
              {getControlItem.options && getControlItem.options.length > 0
                ? getControlItem.options.map((optionItem) => (
                    <SelectItem key={optionItem.id} value={optionItem.id}>
                      {optionItem.label}
                    </SelectItem>
                  ))
                : null}
            </SelectContent>
          </Select>
        );
        break;
      case "textarea":
        element = (
          <Textarea
          className="rounded-[0.4rem] border-amber-50"
            id={getControlItem.name}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            value={currentControlItemValue}
            onChange={(event)=>setFormData({
              ...formData,
              [getControlItem.name]: event.target.value,
            })} 
            />
        );
        break;

      default:
        element = (
          <Input
            id={getControlItem.name}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            type={getControlItem.type}
            value={currentControlItemValue}
            onChange={(event)=>setFormData({
              ...formData,
              [getControlItem.name]: event.target.value,
            })} />

        );
        break;
    }

    return element;
  }

  return (
    <div className="flex flex-col gap-3">
      {formControls.map((controleItem) => (
        <div  key={controleItem.name}>
          <Label htmlFor={controleItem.name}>{controleItem.label}</Label>
          {renderComponentByType(controleItem)}
        </div>
      ))}
    </div>
  );
}

export default FormControls;