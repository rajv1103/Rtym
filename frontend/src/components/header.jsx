import { RiSecurePaymentLine } from "react-icons/ri";
import AvatarIcon from "./avatar-icon";

const HeaderCompo = ({ firstname }) => {
  console.log("Header firstname:", firstname);

  return (
    
    <div className="w-full h-20 px-5 border-b-2 flex items-center justify-between">
      <div className="flex items-center gap-x-3">
        <span className="font-medium text-3xl font-[Roboto] flex">R-Tym</span>
        <RiSecurePaymentLine className="text-3xl" />
      </div>

      <div className="flex items-center gap-x-3">
        <span className="font-medium text-2xl">Hello 👋 {firstname}</span>
        <AvatarIcon firstname={firstname} />
      </div>
    </div>
  );
};

export default HeaderCompo;
