import Button from "@/components/ui/button";
import { PageHeading } from "@/components/ui/heading";
import HeroImage from "@/components/ui/heroImage";
import { Input } from "@/components/ui/input";
import Label from "@/components/ui/label";
import Logo from "@/components/ui/logo";
import { User, Mail, Phone } from "lucide-react";
import React from "react";

const page = () => {
  return (
    <div className="flex h-screen max-h-screen  bg-[#131619] text-white overflow-hidden ">
      <section className="flex flex-1 flex-col justify-between px-6 py-10 md:px-12 lg:px-16 xl:w-1/2 overflow-y-auto no-scrollbar -mt-8">
        <Logo />
        <div className="flex flex-col gap-6 max-w-124  ">
          <PageHeading
            label={"Hey there..."}
            description={"Get Started with   Appointments  "}
          />

          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label For={"name"} label={"Full name"} />
              <Input
                icon={<User className="h-5 w-5 text-gray-400" />}
                id={"name"}
                type={"text"}
                placeholder={"Enter your full name"}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label For={"email"} label={"Email address"} />
              <Input
                icon={<Mail className="h-5 w-5 text-gray-400" />}
                id={"email"}
                placeholder={"example@gmail.com"}
                type={"email"}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label For={"phone"} label={"Phone number"} />
              <Input
                type="tel"
                id="phone"
                placeholder="+00 0342 0453 34"
                icon={<Phone className="h-5 w-5 text-gray-400" />}
              />
            </div>

            <Button path={"/appointment"}>Get Started</Button>
          </form>
        </div>
      </section>

      <HeroImage imagePath={"/image/image-1.png"} />
    </div>
  );
};

export default page;
