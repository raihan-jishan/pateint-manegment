import Button from "@/components/ui/button";
import { PageHeading } from "@/components/ui/heading";
import {
  DatePicker,
  Input,
  ListInput,
  RadioInput,
} from "@/components/ui/input";
import Label from "@/components/ui/label";
import Logo from "@/components/ui/logo";
import Upload from "@/components/ui/upload";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";

const Page = () => {
  return (
    <div className="flex h-screen max-h-screen  bg-[#131619] text-white overflow-hidden ">
      <section className="max-w-6xl flex flex-1 flex-col justify-between px-6 py-10 md:px-12 lg:px-16 xl:w-1/2 overflow-y-auto no-scrollbar -mt-8">
        <Logo />
        <div className="flex flex-col gap-6    ">
          <PageHeading
            label={"Personal Information"}
            description={"Let us know more about yourself"}
          />

          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label For={"name"} label={"Full name"} />
              <Input placeholder={"ex:Jhon"} />
            </div>

            <div className="grid grid-cols-2 w-full gap-2">
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Email address"} />
                <Input
                  id={"email"}
                  icon={<Mail className="w-6 h-6 text-gray-400" />}
                  placeholder={"exaple@gmail.com"}
                  type={"email"}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Phone number"} />
                <Input
                  id={"email"}
                  icon={<Phone className="w-6 h-6 text-gray-400" />}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 w-full gap-2">
              <div className="flex flex-col gap-2">
                <Label For={"phone"} label={"Date of birth"} />

                <DatePicker />
              </div>

              <div className="flex items-center gap-5 mt-5">
                <RadioInput label={"Male"} />
                <RadioInput label={"Female"} />
                <RadioInput label={"Other"} />
              </div>
            </div>

            <div className="grid grid-cols-2 w-full gap-2">
              <div>
                <Label For={"name"} label={"Address"} />
                <Input placeholder={"ex:Jhon"} />
              </div>
              <div>
                <Label For={"name"} label={"Occupation"} />
                <Input placeholder={"ex:Jhon"} />
              </div>
            </div>
            <div className="grid grid-cols-2 w-full gap-2">
              <div>
                <Label For={"name"} label={"Emergency contact name"} />
                <Input placeholder={"ex:Jhon"} />
              </div>
              <div>
                <Label For={"name"} label={"Emergency phone number"} />
                <Input placeholder={"ex:Jhon"} />
              </div>
            </div>

            <PageHeading label={"Medical Information"} />

            <div className="flex flex-col">
              <Label label={"Primary care physician"} />
              <ListInput />
            </div>

            <div className="grid grid-cols-2 w-full gap-2">
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Insurance provider"} />
                <Input
                  id={"email"}
                  placeholder={"exaple@gmail.com"}
                  type={"email"}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Insurance policy pumber"} />
                <Input
                  id={"email"}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 w-full gap-2">
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Allergies (if any)"} />
                <Input
                  id={"email"}
                  placeholder={"exaple@gmail.com"}
                  type={"email"}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Current medications"} />
                <Input
                  id={"email"}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 w-full gap-2">
              <div className="flex flex-col gap-2">
                <Label
                  For={"email"}
                  label={"Family medical history (if relevant)"}
                />
                <Input
                  id={"email"}
                  placeholder={"exaple@gmail.com"}
                  type={"email"}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label For={"email"} label={"Past medical history"} />
                <Input
                  id={"email"}
                  placeholder={"ex:Annual montly check-up"}
                  type={"email"}
                />
              </div>
            </div>

            <PageHeading label={"Identification and Verfication"} />

            <div className="flex flex-col">
              <Label label={"Identification type "} />
              <ListInput />
            </div>
            <div>
              <Label For={"name"} label={"Identification Number"} />
              <Input placeholder={"ex:Jhon"} />
            </div>

            <div className="flex flex-col">
              <Label label={"  Scanned Copy of Identification Document"} />
              <div className="mt-3">
                <Upload />
              </div>
            </div>
            <Button>Submit</Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Page;
