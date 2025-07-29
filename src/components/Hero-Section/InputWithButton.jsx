import { useContext } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { InputContext } from "../../appContext/InputContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function InputWithButton() {
  const { inputValue, setInputValue } = useContext(InputContext);
  const navigate = useNavigate();

  // ! form event trigger
  const handleInputUrl = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") {
      toast.error("Please enter a URL before continuing.", {
        position: "top-center",
      });
    } else {
      navigate("/contact-us");
    }
  };

  return (
    <form
      onSubmit={handleInputUrl}
      className="flex w-full max-w-lg items-center gap-2 flex-wrap md:flex-nowrap bg-white py-4 px-5 rounded-lg mt-5"
    >
      <Input
        type="url"
        placeholder="Enter Website Address"
        className="flex-grow min-w-[200px] px-3 py-2 border border-black"
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
      />
      <Button
        className="w-full md:w-auto uppercase bg-black text-white hover:bg-[#04622E] hover:cursor-pointer hover:text-white"
        type="submit"
        variant="outline"
      >
        Get my Free Proposal
      </Button>
    </form>
  );
}
