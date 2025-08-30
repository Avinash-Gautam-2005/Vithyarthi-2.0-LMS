import { Button } from "../ui/button";
import FormControls from "./form-controls";


function CommonForm({
    handleSubmit,
    buttonText, 
    formControls = [], 
    formData, 
    setFormData,
    isButtonDisabled=false,
}) {
    return ( 
        <form  onSubmit={handleSubmit}>
            {/* render form components here */}
            <FormControls 
            formControls={formControls} 
            formData={formData} 
            setFormData={setFormData} 
            />
            <Button disabled={isButtonDisabled} className="mt-5 w-full bg-black text-white hover:bg-black hover:text-white " type="submit">{buttonText || "Submit"}</Button>
        </form>
     );
}

export default CommonForm;