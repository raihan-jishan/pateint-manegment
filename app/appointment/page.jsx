import Button from "@/components/ui/button";
import { PageHeading } from "@/components/ui/heading";
import HeroImage from "@/components/ui/heroImage";
import { DatePicker, Input, ListInput } from "@/components/ui/input";
import Label from "@/components/ui/label";
import Logo from "@/components/ui/logo";
import { User, Phone } from "lucide-react";

const page = () => {
  return (
    <div className="flex h-screen max-h-screen  bg-[#131619] text-white overflow-hidden ">
      <section className="flex flex-1 flex-col justify-between px-6 py-10 md:px-12 lg:px-16 xl:w-1/2 overflow-y-auto no-scrollbar -mt-8">
        <Logo />
        <div className="flex flex-col gap-6    ">
          <PageHeading
            label={"Hey there 👋"}
            description={"Request a new appointment in 10 seconds"}
          />

          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label For={"name"} label={"Doctor"} />
              <ListInput />
            </div>

            <div className="flex gap-2">
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Reason for appointment"} />
                <Input
                  id={"email"}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Additional comments/notes"} />
                <Input
                  id={"email"}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label For={"phone"} label={"Expected appointment date"} />

              <DatePicker />
            </div>

            <Button>Continue</Button>
          </form>
        </div>
      </section>
      <HeroImage imagePath={"/image/appoitment-image-1.jpg"} />
    </div>
  );
};

export default page;
